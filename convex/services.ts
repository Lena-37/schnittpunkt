// F2: Leistungen eintragen (nur die Inhaberin). Rechte: docs/RECHTE.md.
// - Der Salon kommt immer aus der Anmeldung, nie aus einem Argument.
// - Bei Änderungen an einer Leistung (ID im Argument) wird geprüft, dass der Salon der Leistung der angemeldeten Person gehört.
// - "Nicht gefunden" und "kein Zugriff" haben dieselbe Fehlermeldung.
import { ConvexError, v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { requireSalonOwner, requireUserId } from "./lib/auth";

const MAX_LEISTUNGEN = 50;

const leistungAntwort = v.object({
  _id: v.id("services"),
  name: v.string(),
  durationMinutes: v.number(),
  priceCents: v.number(),
  active: v.boolean(),
});

// Die Leistungen des eigenen Salons. Abgemeldet oder ohne Salon: leere Liste.
export const mine = query({
  args: {},
  returns: v.array(leistungAntwort),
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
    const liste = await ctx.db
      .query("services")
      .withIndex("by_salon", (q) => q.eq("salonId", salon._id))
      .take(MAX_LEISTUNGEN + 1);
    return liste.map((s) => ({
      _id: s._id,
      name: s.name,
      durationMinutes: s.durationMinutes,
      priceCents: s.priceCents,
      active: s.active,
    }));
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    durationMinutes: v.number(),
    priceCents: v.number(),
  },
  returns: v.id("services"),
  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);
    const salon = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    if (salon === null) {
      throw new ConvexError({ code: "KEIN_SALON" });
    }

    const name = args.name.trim();
    if (name.length < 2 || name.length > 60) {
      throw new ConvexError({ code: "NAME_UNGUELTIG" });
    }
    // 5 Minuten bis 8 Stunden, in 5-Minuten-Schritten.
    if (
      !Number.isInteger(args.durationMinutes) ||
      args.durationMinutes < 5 ||
      args.durationMinutes > 480 ||
      args.durationMinutes % 5 !== 0
    ) {
      throw new ConvexError({ code: "DAUER_UNGUELTIG" });
    }
    // 0 bis 1.000 Euro in Cent.
    if (!Number.isInteger(args.priceCents) || args.priceCents < 0 || args.priceCents > 100000) {
      throw new ConvexError({ code: "PREIS_UNGUELTIG" });
    }

    const vorhanden = await ctx.db
      .query("services")
      .withIndex("by_salon", (q) => q.eq("salonId", salon._id))
      .take(MAX_LEISTUNGEN);
    if (vorhanden.length >= MAX_LEISTUNGEN) {
      throw new ConvexError({ code: "ZU_VIELE" });
    }
    if (vorhanden.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
      throw new ConvexError({ code: "NAME_DOPPELT" });
    }

    return await ctx.db.insert("services", {
      salonId: salon._id,
      name,
      durationMinutes: args.durationMinutes,
      priceCents: args.priceCents,
      active: true,
    });
  },
});

// Leistung ein- oder ausschalten (ausgeschaltete Leistungen sind für Kundinnen nicht buchbar).
export const setActive = mutation({
  args: { serviceId: v.id("services"), active: v.boolean() },
  returns: v.null(),
  handler: async (ctx, args) => {
    const leistung = await ctx.db.get(args.serviceId);
    if (leistung === null) {
      // gleiche Meldung wie "kein Zugriff"
      await requireUserId(ctx);
      throw new Error("Kein Zugriff");
    }
    await requireSalonOwner(ctx, leistung.salonId);
    await ctx.db.patch(args.serviceId, { active: args.active });
    return null;
  },
});
