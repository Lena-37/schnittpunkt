// Freie Zeiten berechnen. Wird vom Anzeigen UND vom Buchen benutzt, damit beide dieselbe Regel anwenden.
import type { Doc, Id } from "../_generated/dataModel";
import type { MutationCtx, QueryCtx } from "../_generated/server";
import { berlinZuUtc, heuteBerlin, istEchtesDatum, plusTage, wochentag } from "./zeit";

export const RASTER_MINUTEN = 15;
export const VORLAUF_MS = 60 * 60 * 1000; // frühestens 1 Stunde im Voraus
export const MAX_TAGE_VORAUS = 60;

// Eine Kundin darf ihren Termin bis 24 Stunden vor Beginn selbst verschieben, danach nur per Anruf.
// Dieselbe Regel gilt beim Anzeigen und beim Speichern (Entscheidung von Lena, 10.12.2026).
export const VERSCHIEBEN_FRIST_MS = 24 * 60 * 60 * 1000;

export function kannVerschieben(startsAt: number, jetztMs: number) {
  return startsAt - jetztMs >= VERSCHIEBEN_FRIST_MS;
}

type Ctx = QueryCtx | MutationCtx;

// Ist das Datum heute oder bis zu 60 Tage später (in Berlin)?
export function datumErlaubt(datum: string, jetztMs: number) {
  if (!istEchtesDatum(datum)) return false;
  const heute = heuteBerlin(jetztMs);
  return datum >= heute && datum <= plusTage(heute, MAX_TAGE_VORAUS);
}

// Eine aktive Leistung dieses Salons, sonst null (auch wenn die Kennung zu einem anderen Salon gehört,
// ungültig oder ausgeschaltet ist).
export async function leistungDesSalons(ctx: Ctx, salonId: string, serviceId: string) {
  const id = ctx.db.normalizeId("services", serviceId);
  if (id === null) return null;
  const l = await ctx.db.get(id);
  return l !== null && l.salonId === salonId && l.active ? l : null;
}

// Alle möglichen Startzeiten (UTC-ms) dieses Tages, die zeitlich passen (Öffnungszeit, Dauer, Vorlauf)
// und mit keiner bestehenden Buchung überlappen. Beim Verschieben zählt der eigene Termin nicht als belegt
// (`ignoriere`), sonst ließe er sich nicht um 15 Minuten schieben.
export async function freieStarts(
  ctx: Ctx,
  salon: Doc<"salons">,
  leistung: Doc<"services">,
  datum: string,
  jetztMs: number,
  ignoriere?: Id<"bookings">,
): Promise<number[]> {
  if (!datumErlaubt(datum, jetztMs)) return [];

  const zeile = await ctx.db
    .query("openingHours")
    .withIndex("by_salon_and_weekday", (q) => q.eq("salonId", salon._id).eq("weekday", wochentag(datum)))
    .first();
  if (zeile === null) return [];

  const dauerMs = leistung.durationMinutes * 60 * 1000;
  const tagAnfang = berlinZuUtc(datum, 0);
  const tagEnde = berlinZuUtc(plusTage(datum, 1), 0);

  // Bestehende Buchungen der (einzigen) Mitarbeiterin, die in diesen Tag hineinreichen können.
  const mitarbeiterin = await ctx.db
    .query("staff")
    .withIndex("by_salon", (q) => q.eq("salonId", salon._id))
    .first();
  let belegt: { von: number; bis: number }[] = [];
  if (mitarbeiterin !== null) {
    const buchungen = await ctx.db
      .query("bookings")
      .withIndex("by_staff_and_start", (q) =>
        q
          .eq("staffId", mitarbeiterin._id)
          .gte("startsAt", tagAnfang - 12 * 60 * 60 * 1000)
          .lt("startsAt", tagEnde),
      )
      .take(200);
    belegt = buchungen
      .filter((b) => b.status !== "abgesagt" && b._id !== ignoriere)
      .map((b) => ({ von: b.startsAt, bis: b.endsAt }));
  }

  const starts: number[] = [];
  for (let m = zeile.fromMinutes; m + leistung.durationMinutes <= zeile.toMinutes; m += RASTER_MINUTEN) {
    const start = berlinZuUtc(datum, m);
    const ende = start + dauerMs;
    if (start < jetztMs + VORLAUF_MS) continue;
    if (belegt.some((b) => b.von < ende && b.bis > start)) continue;
    starts.push(start);
  }
  return starts;
}
