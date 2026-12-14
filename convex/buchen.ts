// F4/F5: Öffentliche Buchungsseite. Diese Funktionen sind OHNE Anmeldung erreichbar (Kundinnen haben kein Konto).
// Regeln (docs/RECHTE.md, docs/SPEC.md):
// - Antworten enthalten nur öffentliche Angaben: Salonname, Adresse, Telefon des Salons, aktive Leistungen, freie Zeiten.
//   Nie Besitzerin, Buchungen oder Kundendaten.
// - Der Salon wird über das Kürzel gefunden, die Leistung muss zu GENAU diesem Salon gehören und aktiv sein.
// - Beim Buchen wird alles im Backend noch einmal geprüft, auch ob die Zeit noch frei ist (eine Transaktion).
import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { datumErlaubt, freieStarts, leistungDesSalons, MAX_TAGE_VORAUS } from "./lib/termine";
import { kundenMail } from "./lib/kundenMail";

const MAX_AKTIVE_TERMINE_PRO_KONTAKT = 3;
// Schutz vor Massen-Buchungen mit wechselnden Kontaktdaten: höchstens so viele neue Buchungen pro Salon und Stunde.
const MAX_NEUE_BUCHUNGEN_PRO_STUNDE = 20;

async function salonPerKuerzel(ctx: QueryCtx | MutationCtx, kuerzel: string) {
  return await ctx.db
    .query("salons")
    .withIndex("by_slug", (q) => q.eq("slug", kuerzel.trim().toLowerCase()))
    .first();
}

// Salon-Seite: Name, Adresse und die buchbaren Leistungen. Unbekanntes Kürzel: null.
export const salon = query({
  args: { kuerzel: v.string() },
  returns: v.union(
    v.null(),
    v.object({
      name: v.string(),
      address: v.string(),
      telefon: v.union(v.null(), v.string()),
      leistungen: v.array(
        v.object({
          _id: v.id("services"),
          name: v.string(),
          durationMinutes: v.number(),
          priceCents: v.number(),
        }),
      ),
      maxTageVoraus: v.number(),
    }),
  ),
  handler: async (ctx, args) => {
    const s = await salonPerKuerzel(ctx, args.kuerzel);
    if (s === null) return null;
    const alle = await ctx.db
      .query("services")
      .withIndex("by_salon", (q) => q.eq("salonId", s._id))
      .take(60);
    return {
      name: s.name,
      address: s.address,
      telefon: s.phone ?? null,
      leistungen: alle
        .filter((l) => l.active)
        .map((l) => ({
          _id: l._id,
          name: l.name,
          durationMinutes: l.durationMinutes,
          priceCents: l.priceCents,
        })),
      maxTageVoraus: MAX_TAGE_VORAUS,
    };
  },
});

// Freie Startzeiten (UTC-ms) für eine Leistung an einem Tag ("JJJJ-MM-TT"). Unbekannt oder ungültig: leere Liste.
export const freieZeiten = query({
  args: { kuerzel: v.string(), serviceId: v.string(), datum: v.string() },
  returns: v.array(v.number()),
  handler: async (ctx, args) => {
    const s = await salonPerKuerzel(ctx, args.kuerzel);
    if (s === null) return [];
    const l = await leistungDesSalons(ctx, s._id, args.serviceId);
    if (l === null) return [];
    return await freieStarts(ctx, s, l, args.datum, Date.now());
  },
});

const KONTAKT = /^([^\s@]+@[^\s@]+\.[^\s@]{2,}|\+?[0-9][0-9 /()-]{5,29})$/;

function zufallsToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export const buchen = mutation({
  args: {
    kuerzel: v.string(),
    serviceId: v.string(),
    startsAt: v.number(),
    datum: v.string(),
    customerName: v.string(),
    customerContact: v.string(),
  },
  returns: v.object({
    cancelToken: v.string(),
    startsAt: v.number(),
    endsAt: v.number(),
    leistung: v.string(),
    salon: v.string(),
  }),
  handler: async (ctx, args) => {
    const jetzt = Date.now();
    const s = await salonPerKuerzel(ctx, args.kuerzel);
    if (s === null) throw new ConvexError({ code: "NICHT_GEFUNDEN" });
    const l = await leistungDesSalons(ctx, s._id, args.serviceId);
    if (l === null) throw new ConvexError({ code: "NICHT_GEFUNDEN" });

    const name = args.customerName.trim();
    const kontakt = args.customerContact.trim();
    if (name.length < 2 || name.length > 60) throw new ConvexError({ code: "NAME_UNGUELTIG" });
    if (!KONTAKT.test(kontakt)) throw new ConvexError({ code: "KONTAKT_UNGUELTIG" });

    // Gilt die gewünschte Startzeit für dieses Datum? (Dieselbe Rechnung wie beim Anzeigen.)
    if (!datumErlaubt(args.datum, jetzt)) throw new ConvexError({ code: "ZEIT_VERGEBEN" });
    const frei = await freieStarts(ctx, s, l, args.datum, jetzt);
    if (!frei.includes(args.startsAt)) throw new ConvexError({ code: "ZEIT_VERGEBEN" });

    // Die (einzige) Mitarbeiterin des Salons; wird beim ersten Buchen angelegt.
    let mitarbeiterin = await ctx.db
      .query("staff")
      .withIndex("by_salon", (q) => q.eq("salonId", s._id))
      .first();
    if (mitarbeiterin === null) {
      const id = await ctx.db.insert("staff", { salonId: s._id, name: "Inhaberin", active: true });
      mitarbeiterin = await ctx.db.get(id);
    }
    if (mitarbeiterin === null) throw new ConvexError({ code: "NICHT_GEFUNDEN" });

    // Schutz vor Spam: pro Kontakt höchstens 3 kommende Termine in diesem Salon.
    const kommende = await ctx.db
      .query("bookings")
      .withIndex("by_salon_and_start", (q) => q.eq("salonId", s._id).gte("startsAt", jetzt))
      .take(500);
    const gleicherKontakt = kommende.filter(
      (b) => b.status !== "abgesagt" && b.customerContact.toLowerCase() === kontakt.toLowerCase(),
    );
    if (gleicherKontakt.length >= MAX_AKTIVE_TERMINE_PRO_KONTAKT) {
      throw new ConvexError({ code: "ZU_VIELE_TERMINE" });
    }
    const neueLetzteStunde = kommende.filter((b) => b._creationTime > jetzt - 60 * 60 * 1000);
    if (neueLetzteStunde.length >= MAX_NEUE_BUCHUNGEN_PRO_STUNDE) {
      throw new ConvexError({ code: "ZU_VIEL_ANDRANG" });
    }

    const endsAt = args.startsAt + l.durationMinutes * 60 * 1000;
    const cancelToken = zufallsToken();
    await ctx.db.insert("bookings", {
      salonId: s._id,
      serviceId: l._id,
      staffId: mitarbeiterin._id,
      startsAt: args.startsAt,
      endsAt,
      customerName: name,
      customerContact: kontakt,
      status: "bestaetigt",
      cancelToken,
    });
    await kundenMail(ctx, "gebucht", {
      kontakt,
      name,
      salon: s,
      leistung: l.name,
      startsAt: args.startsAt,
      endsAt,
      schluessel: cancelToken,
    });
    return { cancelToken, startsAt: args.startsAt, endsAt, leistung: l.name, salon: s.name };
  },
});
