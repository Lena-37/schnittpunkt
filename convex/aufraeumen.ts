// Automatisches Löschen von Buchungsdaten (Datenschutzerklärung: „12 Monate nach dem Termin“).
// Entscheidung Lena 14.12.2026: 12 Monate. Läuft täglich über convex/crons.ts.
// - Gelöscht wird die ganze Buchung (Name, Kontakt, Zeit, Link-Schlüssel), auch abgesagte.
// - Maßgeblich ist das Ende des Termins (endsAt), nicht der Tag der Buchung.
// - Nur intern aufrufbar, nie aus dem Browser.
// - Pro Lauf höchstens STAPEL Buchungen; sind es mehr, plant sich die Funktion sofort noch einmal ein.
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { internalMutation } from "./_generated/server";

export const AUFBEWAHRUNG_MS = 365 * 24 * 60 * 60 * 1000;
const STAPEL = 200;

export const alteBuchungenLoeschen = internalMutation({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const grenze = Date.now() - AUFBEWAHRUNG_MS;
    const alte = await ctx.db
      .query("bookings")
      .withIndex("by_end", (q) => q.lt("endsAt", grenze))
      .take(STAPEL);
    for (const b of alte) {
      await ctx.db.delete(b._id);
    }
    if (alte.length === STAPEL) {
      await ctx.scheduler.runAfter(0, internal.aufraeumen.alteBuchungenLoeschen, {});
    }
    return alte.length;
  },
});
