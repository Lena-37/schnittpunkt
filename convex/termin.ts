// F8: Die Kundin öffnet ihren Termin über den persönlichen Link. OHNE Anmeldung erreichbar.
// Regeln (docs/05-features/F8-termin-verschieben.md):
// - Zugriff nur über den geheimen Schlüssel (64 Zeichen, aus Zufallsbytes), nie über eine Buchungs-ID.
// - Die Antwort enthält nur das, was die Kundin selbst wissen darf: ihren Termin und den Salonnamen.
//   Keine IDs, keinen Kontakt, keine anderen Buchungen, keine freien Zeiten.
// - "Nicht gefunden", "abgesagt" und "schon vorbei" geben dieselbe Antwort (null), damit man nichts
//   über fremde Links herausfinden kann.
import { v } from "convex/values";
import { query } from "./_generated/server";
import { kannVerschieben, VERSCHIEBEN_FRIST_MS } from "./lib/termine";

const SCHLUESSEL = /^[0-9a-f]{64}$/;

export const ansehen = query({
  args: { schluessel: v.string() },
  returns: v.union(
    v.null(),
    v.object({
      salon: v.string(),
      adresse: v.string(),
      leistung: v.string(),
      name: v.string(),
      startsAt: v.number(),
      endsAt: v.number(),
      // Ob die Kundin noch selbst verschieben darf, entscheidet das Backend (24-Stunden-Frist).
      verschiebbar: v.boolean(),
      verschiebbarBis: v.number(),
    }),
  ),
  handler: async (ctx, args) => {
    // Falsch geformte Schlüssel gar nicht erst in der Datenbank suchen.
    if (!SCHLUESSEL.test(args.schluessel)) {
      return null;
    }
    const buchung = await ctx.db
      .query("bookings")
      .withIndex("by_cancel_token", (q) => q.eq("cancelToken", args.schluessel))
      .first();
    const jetzt = Date.now();
    if (buchung === null || buchung.status === "abgesagt" || buchung.endsAt < jetzt) {
      return null;
    }
    const salon = await ctx.db.get(buchung.salonId);
    const leistung = await ctx.db.get(buchung.serviceId);
    if (salon === null || leistung === null) {
      return null;
    }
    return {
      salon: salon.name,
      adresse: salon.address,
      leistung: leistung.name,
      name: buchung.customerName,
      startsAt: buchung.startsAt,
      endsAt: buchung.endsAt,
      verschiebbar: kannVerschieben(buchung.startsAt, jetzt),
      verschiebbarBis: buchung.startsAt - VERSCHIEBEN_FRIST_MS,
    };
  },
});
