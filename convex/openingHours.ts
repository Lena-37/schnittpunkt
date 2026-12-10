// F3: Öffnungszeiten festlegen (nur die Inhaberin). Rechte: docs/RECHTE.md.
// - Der Salon kommt immer aus der Anmeldung, nie aus einem Argument.
// - Pro Wochentag ein Zeitfenster (weekday 0 = Montag bis 6 = Sonntag, Minuten seit Mitternacht).
// - "set" ersetzt alle Zeiten des Salons auf einmal (in einer Transaktion).
import { ConvexError, v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { requireUserId } from "./lib/auth";

const tagAntwort = v.object({
  weekday: v.number(),
  fromMinutes: v.number(),
  toMinutes: v.number(),
});

// Die Öffnungszeiten des eigenen Salons. Abgemeldet oder ohne Salon: leere Liste.
export const mine = query({
  args: {},
  returns: v.array(tagAntwort),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      return [];
    }
    const salon = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    if (salon === null) {
      return [];
    }
    const zeilen = await ctx.db
      .query("openingHours")
      .withIndex("by_salon_and_weekday", (q) => q.eq("salonId", salon._id))
      .take(20);
    return zeilen
      .map((z) => ({ weekday: z.weekday, fromMinutes: z.fromMinutes, toMinutes: z.toMinutes }))
      .sort((a, b) => a.weekday - b.weekday);
  },
});

export const set = mutation({
  args: { days: v.array(tagAntwort) },
  returns: v.null(),
  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);
    const salon = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    if (salon === null) {
      throw new ConvexError({ code: "KEIN_SALON" });
    }

    if (args.days.length > 7) {
      throw new ConvexError({ code: "ZEITEN_UNGUELTIG" });
    }
    const gesehen = new Set<number>();
    for (const d of args.days) {
      const ok =
        Number.isInteger(d.weekday) &&
        d.weekday >= 0 &&
        d.weekday <= 6 &&
        Number.isInteger(d.fromMinutes) &&
        Number.isInteger(d.toMinutes) &&
        d.fromMinutes >= 0 &&
        d.toMinutes <= 1440 &&
        d.fromMinutes < d.toMinutes &&
        d.fromMinutes % 5 === 0 &&
        d.toMinutes % 5 === 0;
      if (!ok || gesehen.has(d.weekday)) {
        throw new ConvexError({ code: "ZEITEN_UNGUELTIG" });
      }
      gesehen.add(d.weekday);
    }

    const alte = await ctx.db
      .query("openingHours")
      .withIndex("by_salon_and_weekday", (q) => q.eq("salonId", salon._id))
      .take(20);
    for (const z of alte) {
      await ctx.db.delete(z._id);
    }
    for (const d of args.days) {
      await ctx.db.insert("openingHours", {
        salonId: salon._id,
        weekday: d.weekday,
        fromMinutes: d.fromMinutes,
        toMinutes: d.toMinutes,
      });
    }
    return null;
  },
});
