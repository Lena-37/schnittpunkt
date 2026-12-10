// Salon-Abo über Stripe Checkout (Sandbox). Rechte: docs/RECHTE.md.
// - Die Checkout-Sitzung entsteht hier im Backend mit STRIPE_API_KEY (eingeschränkter Schlüssel).
// - Freigeschaltet wird NUR über den Webhook (convex/http.ts) nach geprüfter Signatur.
// - Die Funktionen, die das Abo setzen, sind intern und aus dem Browser nicht erreichbar.
// - Salon und Besitzerin kommen immer aus der Anmeldung, nie aus einem Argument.
import { ConvexError, v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { action, env, internalMutation, internalQuery } from "./_generated/server";
import { internal } from "./_generated/api";

// Der Salon der angemeldeten Person. Die Anmeldung wird in der Abfrage selbst geprüft
// (die Action reicht sie weiter). Abgemeldet: "abgemeldet", kein Salon: null.
export const eigenerSalon = internalQuery({
  args: {},
  returns: v.union(
    v.null(),
    v.literal("abgemeldet"),
    v.object({ salonId: v.id("salons"), aboStatus: v.optional(v.string()) }),
  ),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      return "abgemeldet" as const;
    }
    const salon = await ctx.db
      .query("salons")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .first();
    return salon === null ? null : { salonId: salon._id, aboStatus: salon.aboStatus };
  },
});

// Startet die Checkout-Sitzung und gibt die Adresse der Stripe-Kasse zurück.
export const startCheckout = action({
  args: {},
  returns: v.string(),
  handler: async (ctx): Promise<string> => {
    const salon = await ctx.runQuery(internal.abo.eigenerSalon, {});
    if (salon === "abgemeldet") {
      throw new Error("Nicht angemeldet");
    }
    if (salon === null) {
      throw new ConvexError({ code: "KEIN_SALON" });
    }
    if (salon.aboStatus === "aktiv") {
      throw new ConvexError({ code: "SCHON_AKTIV" });
    }
    const apiKey = env.STRIPE_API_KEY;
    const priceId = env.STRIPE_PRICE_ID;
    if (!apiKey || !priceId) {
      throw new ConvexError({ code: "NICHT_EINGERICHTET" });
    }
    const siteUrl = env.SITE_URL ?? "http://localhost:3000";

    const form = new URLSearchParams();
    form.set("mode", "subscription");
    form.set("line_items[0][price]", priceId);
    form.set("line_items[0][quantity]", "1");
    form.set("client_reference_id", salon.salonId);
    form.set("subscription_data[metadata][salonId]", salon.salonId);
    form.set("success_url", `${siteUrl}/app?bezahlt=1`);
    form.set("cancel_url", `${siteUrl}/app`);

    const antwort = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });
    if (!antwort.ok) {
      // Keine Details an den Browser, nur ins Protokoll (ohne Schlüssel).
      console.error("Stripe-Checkout fehlgeschlagen, Status", antwort.status);
      throw new ConvexError({ code: "STRIPE_FEHLER" });
    }
    const daten = (await antwort.json()) as { url?: string };
    if (typeof daten.url !== "string") {
      throw new ConvexError({ code: "STRIPE_FEHLER" });
    }
    return daten.url;
  },
});

// Wird nur vom Webhook aufgerufen (nach geprüfter Signatur). Alles in einer Transaktion:
// Ereignis merken (doppelt = ignorieren) und Salon-Abo setzen.
export const verarbeiteEreignis = internalMutation({
  args: {
    eventId: v.string(),
    type: v.string(),
    salonId: v.optional(v.string()),
    customerId: v.optional(v.string()),
    subscriptionId: v.optional(v.string()),
    bezahlt: v.optional(v.boolean()),
  },
  returns: v.string(),
  handler: async (ctx, args) => {
    const bekannt = await ctx.db
      .query("stripeEreignisse")
      .withIndex("by_event", (q) => q.eq("eventId", args.eventId))
      .first();
    if (bekannt !== null) {
      return "doppelt";
    }
    await ctx.db.insert("stripeEreignisse", { eventId: args.eventId, type: args.type });

    // Salon finden: über die Referenz aus dem Checkout, sonst über die Stripe-Kunden-ID.
    let salon = null;
    if (args.salonId) {
      const id = ctx.db.normalizeId("salons", args.salonId);
      if (id !== null) salon = await ctx.db.get(id);
    }
    if (salon === null && args.customerId) {
      const kundenId = args.customerId;
      salon = await ctx.db
        .query("salons")
        .withIndex("by_stripe_customer", (q) => q.eq("stripeCustomerId", kundenId))
        .first();
    }
    if (salon === null) {
      return "kein-salon";
    }

    if (args.type === "checkout.session.completed" || args.type === "invoice.paid") {
      if (args.bezahlt === false) return "nicht-bezahlt";
      await ctx.db.patch(salon._id, {
        aboStatus: "aktiv",
        stripeCustomerId: args.customerId ?? salon.stripeCustomerId,
        stripeSubscriptionId: args.subscriptionId ?? salon.stripeSubscriptionId,
      });
      return "aktiv";
    }
    if (args.type === "invoice.payment_failed" || args.type === "customer.subscription.deleted") {
      await ctx.db.patch(salon._id, { aboStatus: "beendet" });
      return "beendet";
    }
    return "ignoriert";
  },
});
