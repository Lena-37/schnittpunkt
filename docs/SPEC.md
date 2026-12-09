# SPEC · Schnittpunkt (Salon-Buchung)

Stand: 09.12.2026 · Status: **geplant, noch nichts gebaut**. Alles unter „Muss“ ist das Ziel für Version 1.

## Technik
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend und Datenbank:** Convex
- **Anmeldung:** Convex Auth (E-Mail-Link, kein Passwort) für Inhaberinnen und Mitarbeitende
- **Hosting:** Vercel, Code auf GitHub
- **Mails:** Resend (Buchungsbestätigung)
- Kundinnen brauchen **kein Konto**. Sie geben beim Buchen Vorname und E-Mail oder Telefonnummer an.

## Rollen
Details in [RECHTE.md](RECHTE.md). Kurz: Inhaberin, Mitarbeitende, Kundin (ohne Konto).

## Datenmodell (Tabellen in Convex)
| Tabelle | Wichtige Felder |
|---|---|
| `salons` | Name, Adresse, Buchungs-Kürzel (Slug), Inhaberin (User-ID) |
| `staff` | Salon, Name, Konto (User-ID, optional), aktiv |
| `services` | Salon, Name, Dauer in Minuten, Preis in Cent, aktiv |
| `openingHours` | Salon, Wochentag, von, bis |
| `bookings` | Salon, Leistung, Mitarbeiter/in, Start, Ende, Kundenname, Kontakt, Status (`neu`, `bestätigt`, `abgesagt`) |

## Muss (Version 1)
1. Inhaberin legt Konto an und erstellt ihren Salon.
2. Inhaberin trägt Leistungen ein (Name, Dauer, Preis).
3. Inhaberin legt Öffnungszeiten fest.
4. Jeder Salon hat einen öffentlichen Buchungslink (`/<kürzel>`).
5. Kundin wählt Leistung, Tag, freie Uhrzeit und gibt Namen und Kontakt an.
6. Die App zeigt nur freie Zeiten und verhindert Doppelbuchungen.
7. Neue Buchungen erscheinen sofort im Tageskalender der Inhaberin (Echtzeit durch Convex).
8. Kundin bekommt eine Bestätigung per E-Mail mit Absage-Link. Absagen über den Link gehen bis 24 Stunden vor dem Termin.
9. Inhaberin kann Buchungen absagen oder verschieben.

## Kann (später)
- Mehrere Mitarbeitende mit eigenem Kalender
- Erinnerung per E-Mail einen Tag vorher
- Urlaub und Sperrzeiten
- Statistik (Buchungen pro Woche)

## Nicht in Version 1
Online-Bezahlung, Gutscheine, Warteliste, Kundenkonten, Bewertungen.

## Regeln für alle Funktionen (Sicherheit)
- Jede Convex-Funktion hat einen Argument-Validator.
- Die Identität kommt immer aus der Anmeldung (`ctx.auth`), nie aus einem Argument.
- Was nur das Backend braucht, ist eine interne Funktion.
- Öffentlich ist nur: freie Zeiten lesen und eine Buchung anlegen.
- Pro Kontakt und Stunde höchstens 5 Buchungsversuche (Schutz vor Spam).

## Geplante Seiten
| Adresse | Wer | Zweck |
|---|---|---|
| `/` | alle | Landingpage |
| `/<kürzel>` | Kundinnen | Buchung |
| `/app` | Inhaberin, Mitarbeitende | Tageskalender |
| `/app/leistungen` | Inhaberin | Leistungen verwalten |
| `/app/einstellungen` | Inhaberin | Öffnungszeiten, Salon-Daten |
| `/impressum`, `/datenschutz` | alle | Pflichtseiten |
