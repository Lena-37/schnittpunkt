// Sicherheits-Hilfen für alle Convex-Funktionen (Regeln: docs/RECHTE.md, docs/SPEC.md).
// Noch von nichts benutzt: sie sind vorbereitet für die erste Funktion, die Daten liest oder schreibt.
//
// Grundsätze:
// 1. Die Identität kommt immer aus der Anmeldung (ctx.auth), nie aus einem Argument.
// 2. Ein Salon sieht nie die Daten eines anderen Salons.
// 3. "Nicht gefunden" und "kein Zugriff" haben dieselbe Fehlermeldung, damit niemand
//    durch Ausprobieren herausfinden kann, welche Salons es gibt.
import type { MutationCtx, QueryCtx } from "../_generated/server";
import type { Id } from "../_generated/dataModel";

type Ctx = QueryCtx | MutationCtx;

const KEIN_ZUGRIFF = "Kein Zugriff";

// Gibt die angemeldete Person zurück oder wirft einen Fehler.
export async function requireIdentity(ctx: Ctx) {
  const identity = await ctx.auth.getUserIdentity();
  if (identity === null) {
    throw new Error("Nicht angemeldet");
  }
  return identity;
}

// Nur die Inhaberin des Salons (Salon anlegen/ändern, Leistungen, Öffnungszeiten, Einladungen).
export async function requireSalonOwner(ctx: Ctx, salonId: Id<"salons">) {
  const identity = await requireIdentity(ctx);
  const salon = await ctx.db.get(salonId);
  if (salon === null || salon.ownerTokenIdentifier !== identity.tokenIdentifier) {
    throw new Error(KEIN_ZUGRIFF);
  }
  return { identity, salon };
}

// Inhaberin oder aktive Mitarbeitende des Salons (Kalender sehen, Buchungen absagen/verschieben).
export async function requireSalonMember(ctx: Ctx, salonId: Id<"salons">) {
  const identity = await requireIdentity(ctx);
  const salon = await ctx.db.get(salonId);
  if (salon === null) {
    throw new Error(KEIN_ZUGRIFF);
  }
  if (salon.ownerTokenIdentifier === identity.tokenIdentifier) {
    return { identity, salon, role: "owner" as const };
  }
  const eintraege = await ctx.db
    .query("staff")
    .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
    .take(20);
  const istMitarbeitende = eintraege.some((s) => s.salonId === salonId && s.active);
  if (!istMitarbeitende) {
    throw new Error(KEIN_ZUGRIFF);
  }
  return { identity, salon, role: "staff" as const };
}
