// Sicherheits-Hilfen für alle Convex-Funktionen (Regeln: docs/RECHTE.md, docs/SPEC.md).
//
// Grundsätze:
// 1. Die Identität kommt immer aus der Anmeldung (ctx.auth), nie aus einem Argument.
// 2. Wir vergleichen immer die Benutzer-ID (getAuthUserId), NICHT identity.tokenIdentifier oder
//    identity.subject: der Anmelde-Schlüssel identifiziert eine Sitzung, nicht eine Person. Die
//    Kennung wechselt bei jeder Anmeldung, und ein abgemeldeter Schlüssel bleibt bis zum Ablauf
//    gültig. getAuthUserId schlägt die Sitzung nach und liefert nach dem Abmelden null.
// 3. Ein Salon sieht nie die Daten eines anderen Salons.
// 4. "Nicht gefunden" und "kein Zugriff" haben dieselbe Fehlermeldung, damit niemand
//    durch Ausprobieren herausfinden kann, welche Salons es gibt.
import { getAuthUserId } from "@convex-dev/auth/server";
import type { MutationCtx, QueryCtx } from "../_generated/server";
import type { Id } from "../_generated/dataModel";

type Ctx = QueryCtx | MutationCtx;

const KEIN_ZUGRIFF = "Kein Zugriff";

// Gibt die ID der angemeldeten Person zurück oder wirft einen Fehler.
export async function requireUserId(ctx: Ctx): Promise<Id<"users">> {
  const userId = await getAuthUserId(ctx);
  if (userId === null) {
    throw new Error("Nicht angemeldet");
  }
  return userId;
}

// Nur die Inhaberin des Salons (Salon ändern, Leistungen, Öffnungszeiten, Einladungen).
export async function requireSalonOwner(ctx: Ctx, salonId: Id<"salons">) {
  const userId = await requireUserId(ctx);
  const salon = await ctx.db.get(salonId);
  if (salon === null || salon.ownerId !== userId) {
    throw new Error(KEIN_ZUGRIFF);
  }
  return { userId, salon };
}

// Inhaberin oder aktive Mitarbeitende des Salons (Kalender sehen, Buchungen absagen/verschieben).
export async function requireSalonMember(ctx: Ctx, salonId: Id<"salons">) {
  const userId = await requireUserId(ctx);
  const salon = await ctx.db.get(salonId);
  if (salon === null) {
    throw new Error(KEIN_ZUGRIFF);
  }
  if (salon.ownerId === userId) {
    return { userId, salon, role: "owner" as const };
  }
  const eintraege = await ctx.db
    .query("staff")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .take(20);
  const istMitarbeitende = eintraege.some((s) => s.salonId === salonId && s.active);
  if (!istMitarbeitende) {
    throw new Error(KEIN_ZUGRIFF);
  }
  return { userId, salon, role: "staff" as const };
}
