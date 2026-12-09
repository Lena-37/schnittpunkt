# Plan: Wochenbericht per Mail (Prompt 18)

Stand: 09.12.2026. Status: **nur Plan, nichts gebaut.** Es fehlen: Convex (Datenbank, Cron), Resend (Mailversand), eigene Mails als Vorlage für das Design, Konten in der Datenbank. Wird gebaut, sobald Convex und Resend stehen.

## Was der Bericht enthält
Empfängerin nur Lena als Admin (Adresse aus der Convex-Umgebung, nicht im Code).
1. **PostHog, letzte 7 Tage:** Besucher, Seitenaufrufe pro Tag (kleine Balken), Top-Seiten, Herkunft, Top-Ereignisse. Jede Zahl mit Vergleich zur Vorwoche (Pfeil und Prozent).
2. **Datenbank:** neue Konten der Woche und die zwei wichtigsten Einträge laut `docs/05-features/FEATURES.md` (Stand heute: F1 Salon anlegen und F5 Buchung erstellen, passend zu den Ereignissen `salon_angelegt`, `buchung_erstellt`). Nur Zahlen, nie Namen oder E-Mails.
3. **Links** in der Mail: alle mit `utm_source=email&utm_campaign=wochenbericht`.

## Cron und Uhrzeit (UTC-Falle)
Convex-Crons laufen in UTC. 8:00 Uhr deutscher Zeit ist im Winter 07:00 UTC, im Sommer 06:00 UTC. Lösung: Der Cron läuft montags zu **beiden** Zeiten (06:00 und 07:00 UTC). Die Funktion prüft mit `Intl.DateTimeFormat` in der Zeitzone `Europe/Berlin`, ob es gerade 8 Uhr ist, und sendet nur dann. So kommt genau eine Mail, auch bei der Zeitumstellung. Zusätzlich merkt sich die Funktion die Kalenderwoche, damit nie zwei Mails gehen.

## PostHog-Abfrage (laut aktueller Doku, geprüft 09.12.2026)
- Endpunkt: `POST https://eu.posthog.com/api/projects/<PROJECT_ID>/query/` (EU-Host), Header `Authorization: Bearer <persönlicher Schlüssel>`.
- Schlüssel: **persönlicher API-Schlüssel nur mit Bereich `query:read`**, wenn möglich auf dieses eine Projekt beschränkt. Er wird nur einmal angezeigt. Er geht über den Key-Weg (Lena tippt ihn selbst) in die Convex-Umgebung (`POSTHOG_PERSONAL_API_KEY`, `POSTHOG_PROJECT_ID`), nie in Code, Chat oder Git. Der öffentliche Projekt-Token `phc_...` ist dafür NICHT geeignet.
- Grenzen: 240 Abfragen pro Minute, 2400 pro Stunde, 3 gleichzeitig, 10 s je Abfrage. Für einen Bericht pro Woche reichen 5 Abfragen locker.
- Abfragen (HogQL, Namen aus der Doku: `$pageview`, `$pathname`, `$referring_domain`):
  - Besucher und Aufrufe pro Tag: `SELECT toDate(timestamp) AS day, count() AS pageviews, uniq(distinct_id) AS visitors FROM events WHERE event = '$pageview' AND timestamp >= now() - INTERVAL 7 DAY GROUP BY day ORDER BY day`
  - Top-Seiten: dasselbe mit `properties.$pathname`, gruppiert, absteigend, `LIMIT 10`
  - Herkunft: dasselbe mit `properties.$referring_domain`
  - Top-Ereignisse: `SELECT event, count() ... GROUP BY event ORDER BY ... DESC LIMIT 10`
  - Vorwoche: dieselben Abfragen mit dem Zeitfenster 14 bis 7 Tage zurück.
- **Ehrlicher Vorbehalt:** Wie PostHog im cookielosen Modus „Besucher“ zählt, ist in der Doku nicht eindeutig. `uniq(distinct_id)` ist eine Näherung. Der Bericht schreibt deshalb „Besucher (ungefähr)“.

## Mail
- Versand über Resend (Schlüssel über den Key-Weg). Design wie die anderen Mails der App. Die gibt es noch nicht, dann gelten Schnittpunkt-Farben und Schriften aus `docs/DESIGN-LANDING.md`: schlicht, Text-Alternative immer dabei.
- Balken für Seitenaufrufe pro Tag: in der Mail aus einfachen Tabellenzellen mit Breite in Prozent (kein Bild, keine Skripte, funktioniert in allen Mailprogrammen).
- Datenschutz: nur Zahlen. Pfade und Herkunftsdomains sind keine Personendaten; Adressen mit Parametern (z. B. `?token=`) werden trotzdem vor dem Eintrag auf den Pfad gekürzt.

## Test
Nach dem Bauen einmal eine Test-Mail an Lena (manuell ausgelöst), danach die Cron-Zeit prüfen (Log der Berliner Stunde).

## Was Lena tun muss, wenn es so weit ist
1. Persönlichen PostHog-Schlüssel mit `query:read` anlegen (Einstellungen, Personal API keys) und über den Key-Weg einfügen.
2. Resend-Konto anlegen und Schlüssel einfügen.
