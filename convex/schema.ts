// Datenmodell von Schnittpunkt, nach docs/SPEC.md. Wer was darf: docs/RECHTE.md.
// Noch ohne Anmeldung: "ownerTokenIdentifier" und "tokenIdentifier" speichern später die
// Kennung der angemeldeten Person (ctx.auth.getUserIdentity().tokenIdentifier), nie ein Argument.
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
    ownerTokenIdentifier: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_owner", ["ownerTokenIdentifier"]),

  // Mitarbeitende eines Salons. Das Konto ist optional (Mitarbeitende ohne Login sind möglich).
  staff: defineTable({
    salonId: v.id("salons"),
    name: v.string(),
    tokenIdentifier: v.optional(v.string()),
    active: v.boolean(),
  })
    .index("by_salon", ["salonId"])
    .index("by_token", ["tokenIdentifier"]),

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
  })
    .index("by_salon_and_start", ["salonId", "startsAt"])
    .index("by_staff_and_start", ["staffId", "startsAt"])
    .index("by_cancel_token", ["cancelToken"]),
});
