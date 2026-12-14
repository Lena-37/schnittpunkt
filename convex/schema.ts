// Datenmodell von Schnittpunkt, nach docs/SPEC.md. Wer was darf: docs/RECHTE.md.
// "ownerId" und "userId" sind die Benutzer-ID der angemeldeten Person (getAuthUserId in
// convex/lib/auth.ts), nie ein Argument und nie die Sitzungs-Kennung des Anmelde-Schlüssels.
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Benutzerinnen (Inhaberinnen und Mitarbeitende mit Konto). Für Convex Auth, bewusst ohne Felder:
  // keine Namen und keine E-Mail-Adressen hier, die Anmeldedaten verwaltet die Auth-Komponente.
  users: defineTable({}),

  // Ein Salon gehört genau einer Inhaberin. Der Slug ist der öffentliche Buchungslink (/<slug>).
  salons: defineTable({
    name: v.string(),
    address: v.string(),
    slug: v.string(),
    ownerId: v.id("users"),
    // Öffentliche Telefonnummer des Salons (Anzeige-Form, convex/lib/telefon.ts). Optional, ältere Salons haben keine.
    phone: v.optional(v.string()),
    // Salon-Abo (Stripe). Wird NUR vom Webhook gesetzt (convex/abo.ts, interne Funktion), nie vom Browser.
    aboStatus: v.optional(v.union(v.literal("aktiv"), v.literal("beendet"))),
    stripeCustomerId: v.optional(v.string()),
    stripeSubscriptionId: v.optional(v.string()),
    // Gekündigt zum Ende des bezahlten Zeitraums (das Abo bleibt bis dahin aktiv).
    kuendigtZumPeriodenende: v.optional(v.boolean()),
    // Wann die Inhaberin den AGB und dem sofortigen Beginn (Widerrufsrecht) zugestimmt hat (Nachweis).
    widerrufZugestimmtAm: v.optional(v.number()),
  })
    .index("by_slug", ["slug"])
    .index("by_owner", ["ownerId"])
    .index("by_stripe_customer", ["stripeCustomerId"]),

  // Kündigungen ohne Anmeldung (/kuendigen). Nur Eingang, Lena prüft und kündigt bei Stripe (convex/kuendigung.ts).
  kuendigungen: defineTable({
    name: v.string(),
    email: v.string(),
    salon: v.string(),
    eingegangenAm: v.number(),
  }),

  // Schon verarbeitete Stripe-Ereignisse, damit ein doppelt gesendetes Ereignis nur einmal wirkt.
  stripeEreignisse: defineTable({
    eventId: v.string(),
    type: v.string(),
  }).index("by_event", ["eventId"]),

  // Mitarbeitende eines Salons. Das Konto ist optional (Mitarbeitende ohne Login sind möglich).
  staff: defineTable({
    salonId: v.id("salons"),
    name: v.string(),
    userId: v.optional(v.id("users")),
    active: v.boolean(),
  })
    .index("by_salon", ["salonId"])
    .index("by_user", ["userId"]),

  // Leistungen: Dauer in Minuten, Preis in Cent.
  services: defineTable({
    salonId: v.id("salons"),
    name: v.string(),
    durationMinutes: v.number(),
    priceCents: v.number(),
    active: v.boolean(),
  }).index("by_salon", ["salonId"]),

  // Öffnungszeiten: weekday 0 = Montag bis 6 = Sonntag, Zeiten als Minuten seit Mitternacht.
  openingHours: defineTable({
    salonId: v.id("salons"),
    weekday: v.number(),
    fromMinutes: v.number(),
    toMinutes: v.number(),
  }).index("by_salon_and_weekday", ["salonId", "weekday"]),

  // Buchungen. Start und Ende als Zeitstempel in Millisekunden.
  // cancelToken: langes Zufalls-Token für den Absage-Link, nie eine fortlaufende Nummer.
  // Kundendaten (Name, Kontakt) werden nie in öffentlichen Antworten ausgegeben.
  bookings: defineTable({
    salonId: v.id("salons"),
    serviceId: v.id("services"),
    staffId: v.id("staff"),
    startsAt: v.number(),
    endsAt: v.number(),
    customerName: v.string(),
    customerContact: v.string(),
    status: v.union(v.literal("neu"), v.literal("bestaetigt"), v.literal("abgesagt")),
    cancelToken: v.string(),
    // Wann die Kundin den Termin selbst verschoben hat (für die Markierung im Kalender der Inhaberin).
    verschobenAm: v.optional(v.number()),
  })
    .index("by_salon_and_start", ["salonId", "startsAt"])
    .index("by_staff_and_start", ["staffId", "startsAt"])
    .index("by_cancel_token", ["cancelToken"])
    // Für das automatische Löschen 12 Monate nach dem Termin (convex/aufraeumen.ts).
    .index("by_end", ["endsAt"]),
});
