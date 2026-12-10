// Stripe-Webhook: schaltet das Salon-Abo frei, aber nur mit gültiger Signatur.
// Adresse: https://<deployment>.convex.site/stripe/webhook
import { httpRouter } from "convex/server";
import { env, httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

const http = httpRouter();

const TOLERANZ_SEKUNDEN = 300;

function hexZuBytes(hex: string): Uint8Array<ArrayBuffer> | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-f]*$/i.test(hex)) return null;
  const bytes = new Uint8Array(new ArrayBuffer(hex.length / 2));
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

// Prüft die Stripe-Signatur: HMAC-SHA256 über "<zeit>.<roher Text>" mit dem Webhook-Geheimnis.
async function signaturGueltig(rohtext: string, kopf: string | null, geheimnis: string) {
  if (!kopf) return false;
  let zeit = "";
  const signaturen: string[] = [];
  for (const teil of kopf.split(",")) {
    const [k, wert] = teil.split("=");
    if (k === "t") zeit = wert ?? "";
    if (k === "v1" && wert) signaturen.push(wert);
  }
  const sekunden = Number(zeit);
  if (!Number.isFinite(sekunden) || signaturen.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - sekunden) > TOLERANZ_SEKUNDEN) return false;

  const schluessel = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(geheimnis),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const daten = new TextEncoder().encode(`${zeit}.${rohtext}`);
  for (const sig of signaturen) {
    const bytes = hexZuBytes(sig);
    if (bytes === null) continue;
    // verify vergleicht in konstanter Zeit
    if (await crypto.subtle.verify("HMAC", schluessel, bytes, daten)) return true;
  }
  return false;
}

http.route({
  path: "/stripe/webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const geheimnis = env.STRIPE_WEBHOOK_SECRET;
    if (!geheimnis) {
      return new Response("Nicht eingerichtet", { status: 503 });
    }
    // Wichtig: den rohen Text lesen, nicht das geparste JSON, sonst stimmt die Signatur nicht.
    const rohtext = await request.text();
    if (!(await signaturGueltig(rohtext, request.headers.get("stripe-signature"), geheimnis))) {
      return new Response("Ungültige Signatur", { status: 400 });
    }

    let ereignis: {
      id?: string;
      type?: string;
      data?: { object?: Record<string, unknown> };
    };
    try {
      ereignis = JSON.parse(rohtext);
    } catch {
      return new Response("Ungültig", { status: 400 });
    }
    if (typeof ereignis.id !== "string" || typeof ereignis.type !== "string") {
      return new Response("Ungültig", { status: 400 });
    }
    const obj = ereignis.data?.object ?? {};
    const text = (wert: unknown) => (typeof wert === "string" ? wert : undefined);

    const ergebnis = await ctx.runMutation(internal.abo.verarbeiteEreignis, {
      eventId: ereignis.id,
      type: ereignis.type,
      salonId: text(obj.client_reference_id) ?? text((obj.metadata as Record<string, unknown> | undefined)?.salonId),
      customerId: text(obj.customer),
      // Bei Abo-Ereignissen ist die Abo-ID das Objekt selbst, sonst steht sie im Feld "subscription".
      subscriptionId: ereignis.type.startsWith("customer.subscription.") ? text(obj.id) : text(obj.subscription),
      bezahlt:
        ereignis.type === "checkout.session.completed"
          ? obj.payment_status === "paid" || obj.payment_status === "no_payment_required"
          : undefined,
    });
    return new Response(ergebnis, { status: 200 });
  }),
});

export default http;
