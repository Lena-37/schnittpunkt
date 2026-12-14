// F8: Die Kundin öffnet ihren Termin über den persönlichen Link. OHNE Anmeldung erreichbar.
// Regeln (docs/05-features/F8-termin-verschieben.md):
// - Zugriff nur über den geheimen Schlüssel (64 Zeichen, aus Zufallsbytes), nie über eine Buchungs-ID.
// - Die Antwort enthält nur das, was die Kundin selbst wissen darf: ihren Termin, den Salonnamen und die
//   öffentlichen Leistungen des Salons. Keinen Kontakt, keine anderen Buchungen, keine Kundendaten.
// - "Nicht gefunden", "abgesagt" und "schon vorbei" geben dieselbe Antwort (null bzw. leere Liste),
//   damit man nichts über fremde Links herausfinden kann.
// - Ob verschoben werden darf (24-Stunden-Frist), entscheidet immer das Backend.
import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import {
  freieStarts,
  kannVerschieben,
  leistungDesSalons,
  VERSCHIEBEN_FRIST_MS,
} from "./lib/termine";
import { kundenMail } from "./lib/kundenMail";

const SCHLUESSEL = /^[0-9a-f]{64}$/;

// Die aktive (nicht abgesagte, nicht vorbeigegangene) Buchung zu diesem Schlüssel, sonst null.
async function buchungZuSchluessel(ctx: QueryCtx | MutationCtx, schluessel: string, jetzt: number) {
  // Falsch geformte Schlüssel gar nicht erst in der Datenbank suchen.
  if (!SCHLUESSEL.test(schluessel)) {
    return null;
  }
  const buchung = await ctx.db
    .query("bookings")
    .withIndex("by_cancel_token", (q) => q.eq("cancelToken", schluessel))
    .first();
  if (buchung === null || buchung.status === "abgesagt" || buchung.endsAt < jetzt) {
    return null;
  }
  return buchung;
}

export const ansehen = query({
  args: { schluessel: v.string() },
  returns: v.union(
    v.null(),
    v.object({
      salon: v.string(),
      adresse: v.string(),
      telefon: v.union(v.null(), v.string()),
      leistung: v.string(),
      leistungId: v.id("services"),
      name: v.string(),
      startsAt: v.number(),
      endsAt: v.number(),
      // Ob die Kundin noch selbst verschieben darf, entscheidet das Backend (24-Stunden-Frist).
      verschiebbar: v.boolean(),
      verschiebbarBis: v.number(),
      // Die Leistungen, auf die sie umbuchen könnte (nur eingeschaltete, nur dieses Salons).
      leistungen: v.array(
        v.object({
          _id: v.id("services"),
          name: v.string(),
          durationMinutes: v.number(),
          priceCents: v.number(),
        }),
      ),
    }),
  ),
  handler: async (ctx, args) => {
    const jetzt = Date.now();
    const buchung = await buchungZuSchluessel(ctx, args.schluessel, jetzt);
    if (buchung === null) {
      return null;
    }
    const salon = await ctx.db.get(buchung.salonId);
    const leistung = await ctx.db.get(buchung.serviceId);
    if (salon === null || leistung === null) {
      return null;
    }
    const verschiebbar = kannVerschieben(buchung.startsAt, jetzt);
    let leistungen: { _id: typeof leistung._id; name: string; durationMinutes: number; priceCents: number }[] = [];
    if (verschiebbar) {
      const alle = await ctx.db
        .query("services")
        .withIndex("by_salon", (q) => q.eq("salonId", salon._id))
        .take(60);
      leistungen = alle
        .filter((l) => l.active)
        .map((l) => ({ _id: l._id, name: l.name, durationMinutes: l.durationMinutes, priceCents: l.priceCents }));
    }
    return {
      salon: salon.name,
      adresse: salon.address,
      telefon: salon.phone ?? null,
      leistung: leistung.name,
      leistungId: leistung._id,
      name: buchung.customerName,
      startsAt: buchung.startsAt,
      endsAt: buchung.endsAt,
      verschiebbar,
      verschiebbarBis: buchung.startsAt - VERSCHIEBEN_FRIST_MS,
      leistungen,
    };
  },
});

// Die Kundin verschiebt ihren Termin auf eine neue Leistung und Zeit. OHNE Anmeldung, nur mit dem Schlüssel.
// Alles wird hier im Backend noch einmal geprüft (die Anzeige im Browser schützt nichts), und zwar in
// derselben Transaktion wie das Speichern: Link gültig, Frist des ALTEN Termins, Leistung des Salons,
// neue Zeit wirklich frei. Zwei gleichzeitige Verschiebungen auf dieselbe Zeit: nur eine gewinnt.
// Der Schlüssel bleibt gleich, damit der gespeicherte Link der Kundin weiter funktioniert.
export const verschieben = mutation({
  args: {
    schluessel: v.string(),
    serviceId: v.string(),
    datum: v.string(),
    startsAt: v.number(),
  },
  returns: v.object({ startsAt: v.number(), endsAt: v.number(), leistung: v.string() }),
  handler: async (ctx, args) => {
    const jetzt = Date.now();
    const buchung = await buchungZuSchluessel(ctx, args.schluessel, jetzt);
    // Falscher, abgesagter und abgelaufener Link: dieselbe Meldung.
    if (buchung === null) {
      throw new ConvexError({ code: "LINK_UNGUELTIG" });
    }
    if (!kannVerschieben(buchung.startsAt, jetzt)) {
      throw new ConvexError({ code: "FRIST_VORBEI" });
    }
    const salon = await ctx.db.get(buchung.salonId);
    if (salon === null) {
      throw new ConvexError({ code: "LINK_UNGUELTIG" });
    }
    const leistung = await leistungDesSalons(ctx, salon._id, args.serviceId);
    if (leistung === null) {
      throw new ConvexError({ code: "NICHT_GEFUNDEN" });
    }
    if (leistung._id === buchung.serviceId && args.startsAt === buchung.startsAt) {
      throw new ConvexError({ code: "UNVERAENDERT" });
    }
    // Dieselbe Rechnung wie beim Anzeigen der freien Zeiten; der eigene Termin zählt nicht als belegt.
    const frei = await freieStarts(ctx, salon, leistung, args.datum, jetzt, buchung._id);
    if (!frei.includes(args.startsAt)) {
      throw new ConvexError({ code: "ZEIT_VERGEBEN" });
    }
    const endsAt = args.startsAt + leistung.durationMinutes * 60 * 1000;
    await ctx.db.patch(buchung._id, {
      serviceId: leistung._id,
      startsAt: args.startsAt,
      endsAt,
      verschobenAm: jetzt,
    });
    await kundenMail(ctx, "verschoben", {
      kontakt: buchung.customerContact,
      name: buchung.customerName,
      salon,
      leistung: leistung.name,
      startsAt: args.startsAt,
      endsAt,
      schluessel: buchung.cancelToken,
    });
    return { startsAt: args.startsAt, endsAt, leistung: leistung.name };
  },
});

// Freie Startzeiten (UTC-ms) für das Verschieben dieses Termins: für eine Leistung dieses Salons an einem Tag.
// Der eigene Termin zählt dabei nicht als belegt. Nach Ablauf der Frist, bei falschem Schlüssel, fremder oder
// ausgeschalteter Leistung und ungültigem Datum: leere Liste.
export const freieZeiten = query({
  args: { schluessel: v.string(), serviceId: v.string(), datum: v.string() },
  returns: v.array(v.number()),
  handler: async (ctx, args) => {
    const jetzt = Date.now();
    const buchung = await buchungZuSchluessel(ctx, args.schluessel, jetzt);
    if (buchung === null || !kannVerschieben(buchung.startsAt, jetzt)) {
      return [];
    }
    const salon = await ctx.db.get(buchung.salonId);
    if (salon === null) {
      return [];
    }
    const leistung = await leistungDesSalons(ctx, salon._id, args.serviceId);
    if (leistung === null) {
      return [];
    }
    return await freieStarts(ctx, salon, leistung, args.datum, jetzt, buchung._id);
  },
});

// Die Kundin sagt ihren Termin ab. OHNE Anmeldung, nur mit dem Schlüssel. Dieselbe 24-Stunden-Frist wie beim
// Verschieben, danach nur per Anruf. Die Zeit wird sofort wieder frei. Falscher, schon abgesagter und
// abgelaufener Link: dieselbe Meldung.
export const absagen = mutation({
  args: { schluessel: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    const jetzt = Date.now();
    const buchung = await buchungZuSchluessel(ctx, args.schluessel, jetzt);
    if (buchung === null) {
      throw new ConvexError({ code: "LINK_UNGUELTIG" });
    }
    if (!kannVerschieben(buchung.startsAt, jetzt)) {
      throw new ConvexError({ code: "FRIST_VORBEI" });
    }
    await ctx.db.patch(buchung._id, { status: "abgesagt" });
    const salon = await ctx.db.get(buchung.salonId);
    const leistung = await ctx.db.get(buchung.serviceId);
    if (salon !== null && leistung !== null) {
      await kundenMail(ctx, "abgesagt_kundin", {
        kontakt: buchung.customerContact,
        name: buchung.customerName,
        salon,
        leistung: leistung.name,
        startsAt: buchung.startsAt,
        endsAt: buchung.endsAt,
        schluessel: buchung.cancelToken,
      });
    }
    return null;
  },
});
