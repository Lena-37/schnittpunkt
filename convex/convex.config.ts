// Komponenten für die Anmeldung (Convex Auth, E-Mail-Link) und den Mailversand (Resend).
// Die Werte unter "env" stehen in den Einstellungen des Convex-Projekts, nie im Code:
// RESEND_API_KEY (geheim), SENDER_EMAIL, SENDER_NAME, SITE_URL.
import { defineApp } from "convex/server";
import { v } from "convex/values";
import auth from "@convex-dev/auth/convex.config.js";
import authEmail from "@convex-dev/auth/components/email/convex.config.js";
import resend from "@convex-dev/resend/convex.config.js";

const app = defineApp({
  env: {
    RESEND_API_KEY: v.string(),
    SENDER_EMAIL: v.string(),
    SENDER_NAME: v.optional(v.string()),
    SITE_URL: v.optional(v.string()),
    // Mails an Kundinnen (gebucht/verschoben/abgesagt, convex/lib/kundenMail.ts). Nur "an" schaltet ein.
    // Erst einschalten mit eigener Resend-Domain und ergänzter Datenschutzerklärung.
    KUNDEN_MAILS: v.optional(v.string()),
    // Stripe-Testkasse (Sandbox). Optional, damit die App auch ohne Stripe startet.
    STRIPE_API_KEY: v.optional(v.string()),
    STRIPE_WEBHOOK_SECRET: v.optional(v.string()),
    STRIPE_PRICE_ID: v.optional(v.string()),
  },
});

app.use(auth);
app.use(authEmail);
app.use(resend);

export default app;
