// F6: Tageskalender der Inhaberin. Rechte: docs/RECHTE.md.
// - Der Salon kommt immer aus der Anmeldung (Besitzerin), nie aus einem Argument.
// - Abgemeldet, ohne Salon oder mit ungültigem Datum: leere Liste.
// - Enthält Namen und Kontakte der Kundinnen, deshalb NUR für die Besitzerin des Salons.
// - "absagen" (ganz unten): nur Inhaberin oder aktive Mitarbeitende des Salons dieser Buchung.
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { requireSalonMember, requireUserId } from "./lib/auth";
import { berlinZuUtc, istEchtesDatum, plusTage } from "./lib/zeit";
import { kundenMail } from "./lib/kundenMail";

export const tag = query({
  args: { datum: v.string() },
  returns: v.array(
    v.object({
      _id: v.id("bookings"),
      startsAt: v.number(),
      endsAt: v.number(),
      leistung: v.string(),
      customerName: v.string(),
      customerContact: v.string(),
      status: v.union(v.literal("neu"), v.literal("bestaetigt"), v.literal("abgesagt")),
      // Gesetzt, wenn die Kundin den Termin selbst verschoben hat (Zeitpunkt der Verschiebung).
      verschobenAm: v.optional(v.number()),
    }),
  ),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null || !istEchtesDatum(args.datum)) {
      return [];
    }
    const salon = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    if (salon === null) {
      return [];
    }
    const buchungen = await ctx.db
      .query("bookings")
      .withIndex("by_salon_and_start", (q) =>
        q
          .eq("salonId", salon._id)
          .gte("startsAt", berlinZuUtc(args.datum, 0))
          .lt("startsAt", berlinZuUtc(plusTage(args.datum, 1), 0)),
      )
      .take(200);
    // Leistungen des Salons einmal laden und nachschlagen statt pro Buchung einzeln (Kosten-Wächter 14.12.2026).
    const leistungen = await ctx.db
      .query("services")
      .withIndex("by_salon", (q) => q.eq("salonId", salon._id))
      .take(200);
    const leistungsName = new Map(leistungen.map((l) => [l._id, l.name]));
    return buchungen.map((b) => ({
      _id: b._id,
      startsAt: b.startsAt,
      endsAt: b.endsAt,
      leistung: leistungsName.get(b.serviceId) ?? "Leistung",
      customerName: b.customerName,
      customerContact: b.customerContact,
      status: b.status,
      verschobenAm: b.verschobenAm,
    }));
  },
});

// Die Inhaberin (oder aktive Mitarbeitende) sagt einen Termin ihres Salons ab, jederzeit.
// Fremde und nicht vorhandene Buchungen: dieselbe Meldung "Kein Zugriff".
export const absagen = mutation({
  args: { bookingId: v.id("bookings") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const buchung = await ctx.db.get(args.bookingId);
    if (buchung === null) {
      await requireUserId(ctx);
      throw new Error("Kein Zugriff");
    }
    const { salon } = await requireSalonMember(ctx, buchung.salonId);
    if (buchung.status !== "abgesagt") {
      await ctx.db.patch(args.bookingId, { status: "abgesagt" });
      // Mail nur für Termine, die noch nicht vorbei sind.
      const leistung = await ctx.db.get(buchung.serviceId);
      if (leistung !== null && buchung.endsAt > Date.now()) {
        await kundenMail(ctx, "abgesagt_salon", {
          kontakt: buchung.customerContact,
          name: buchung.customerName,
          salon,
          leistung: leistung.name,
          startsAt: buchung.startsAt,
          endsAt: buchung.endsAt,
          schluessel: buchung.cancelToken,
        });
      }
    }
    return null;
  },
});
