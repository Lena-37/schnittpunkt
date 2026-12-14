// F1: Salon anlegen und den eigenen Salon abfragen. Rechte: docs/RECHTE.md.
// - Die Identität kommt immer aus der Anmeldung (Benutzer-ID über getAuthUserId), nie aus einem Argument.
// - Die Besitzerin wird nie aus dem Argument übernommen, sondern aus der Anmeldung gesetzt.
// - Antworten enthalten nie die Kennung der Besitzerin.
import { ConvexError, v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { requireUserId } from "./lib/auth";
import { telefonPruefen } from "./lib/telefon";

// Kürzel, die als Adresse der Seite schon vergeben sind (oder später sein könnten).
const RESERVIERT = new Set([
  "app",
  "anmelden",
  "abmelden",
  "auth",
  "api",
  "admin",
  "datenschutz",
  "impressum",
  "sign-in-with-link",
  "termin",
  "signin",
  "signout",
  "login",
  "logout",
  "sitemap",
  "robots",
  "favicon",
  "hilfe",
  "support",
  "buchen",
  "agb",
  "kuendigen",
  "www",
]);

// 3 bis 30 Zeichen: Kleinbuchstaben, Ziffern und Bindestriche, nicht am Anfang oder Ende.
const KUERZEL = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;

const salonAntwort = v.object({
  _id: v.id("salons"),
  name: v.string(),
  address: v.string(),
  slug: v.string(),
  telefon: v.union(v.null(), v.string()),
  abo: v.union(v.literal("aktiv"), v.literal("kein")),
  kuendigt: v.boolean(),
});

export const create = mutation({
  args: {
    name: v.string(),
    address: v.string(),
    slug: v.string(),
  },
  returns: v.id("salons"),
  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);

    const name = args.name.trim();
    const address = args.address.trim();
    const slug = args.slug.trim().toLowerCase();

    if (name.length < 2 || name.length > 80) {
      throw new ConvexError({ code: "NAME_UNGUELTIG" });
    }
    if (address.length < 5 || address.length > 200) {
      throw new ConvexError({ code: "ADRESSE_UNGUELTIG" });
    }
    if (!KUERZEL.test(slug)) {
      throw new ConvexError({ code: "KUERZEL_UNGUELTIG" });
    }
    if (RESERVIERT.has(slug)) {
      throw new ConvexError({ code: "KUERZEL_RESERVIERT" });
    }

    // Version 1: ein Salon pro Konto.
    const eigener = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    if (eigener !== null) {
      throw new ConvexError({ code: "SCHON_VORHANDEN" });
    }

    // Mutationen laufen in Convex als Ganzes (kein Wettlauf zwischen Prüfen und Anlegen).
    const belegt = await ctx.db
      .query("salons")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .first();
    if (belegt !== null) {
      throw new ConvexError({ code: "KUERZEL_BELEGT" });
    }

    return await ctx.db.insert("salons", {
      name,
      address,
      slug,
      ownerId: userId,
    });
  },
});

// Telefonnummer des EIGENEN Salons setzen oder löschen (leer = löschen). Der Salon kommt aus der
// Anmeldung (by_owner), nie aus einem Argument, deshalb kann niemand einen fremden Salon ändern.
export const telefonSetzen = mutation({
  args: { telefon: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);
    const telefon = telefonPruefen(args.telefon);
    if (telefon === null) {
      throw new ConvexError({ code: "TELEFON_UNGUELTIG" });
    }
    const salon = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    if (salon === null) {
      throw new ConvexError({ code: "KEIN_SALON" });
    }
    await ctx.db.patch(salon._id, { phone: telefon === "" ? undefined : telefon });
    return null;
  },
});

// Der eigene Salon der angemeldeten Person, sonst null. Abgemeldet: null, kein Fehler,
// weil die Seite die Abfrage schon stellt, bevor die Anmeldung geladen ist.
export const mine = query({
  args: {},
  returns: v.union(v.null(), salonAntwort),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      return null;
    }
    const salon = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    if (salon === null) {
      return null;
    }
    return {
      _id: salon._id,
      name: salon.name,
      address: salon.address,
      slug: salon.slug,
      telefon: salon.phone ?? null,
      abo: salon.aboStatus === "aktiv" ? ("aktiv" as const) : ("kein" as const),
      kuendigt: salon.kuendigtZumPeriodenende === true,
    };
  },
});
