# FEATURES · Salon-Buchung

Stand: 10.12.2026 · **F1 ist lokal gebaut, alles andere noch nicht.** Die Spalte „Status“ ändern wir, sobald ein Feature wirklich läuft. Auf der Landingpage steht nur, was hier auf „fertig“ steht.

| Nr. | Feature | Wichtig? | Status |
|---|---|---|---|
| F1 | Konto und Salon anlegen | Kern | lokal fertig, nicht live (Anmeldung per E-Mail-Link und Salon anlegen laufen, 11 Tests plus 15 Sicherheitstests bestanden) |
| F2 | Leistungen eintragen | Kern | lokal fertig, nicht live (Liste, Hinzufügen, Ein-/Ausschalten, 20 Sicherheitstests bestanden) |
| F3 | Öffnungszeiten festlegen | Kern | lokal fertig, nicht live (pro Wochentag ein Zeitfenster oder geschlossen, 23 Sicherheitstests bestanden) |
| F4 | Öffentlicher Buchungslink | Kern | lokal fertig, nicht live (Buchungsseite unter /<kürzel> ohne Anmeldung, Buchen mit Doppelbuchungsschutz, 36 Tests bestanden). Es fehlen: Bestätigungs-Mail (F7), Kalender (F6) und die Seite hinter dem persönlichen Link |
| F5 | Kundin bucht freie Zeit | Kern | lokal fertig, nicht live (Buchungsseite unter /<kürzel> ohne Anmeldung, Buchen mit Doppelbuchungsschutz, 36 Tests bestanden). Es fehlen: Bestätigungs-Mail (F7), Kalender (F6) und die Seite hinter dem persönlichen Link |
| F6 | Buchung erscheint sofort im Kalender | Kern | lokal fertig, nicht live (Tagesansicht auf /app, Tag davor/danach, 13 Sicherheitstests bestanden). Die Markierung „verschoben“ ist mit F8 dazugekommen |
| F7 | Bestätigungs-Mail mit Absage-Link | wichtig | geplant |
| F8 | Buchung absagen oder verschieben | wichtig | Verschieben durch die Kundin: lokal fertig, nicht live (alle 9 Prüfsätze im Browser erfüllt, 29 + 8 Rechte- und Frist-Tests bestanden, Markierung im Kalender). Es fehlen: Absagen, Bestätigungs-Mail (F7) |
| F9 | Mehrere Mitarbeitende | später | geplant |
| F10 | Erinnerung am Vortag | später | geplant |

## Die zwei wichtigsten Zahlen für den Wochenbericht
Der Wochenbericht (Prompt 18) zählt aus der Datenbank:
1. **Neue Salons (Konten)** pro Woche
2. **Neue Buchungen** pro Woche

## Drei Ereignisse für PostHog (Prompt 15)
Sie zeigen, ob die App wirklich genutzt wird. Ohne Namen und E-Mails:
1. `salon_angelegt`: Eine Inhaberin hat ihren Salon erstellt.
2. `leistung_angelegt`: Eine Inhaberin hat die erste Leistung eingetragen.
3. `buchung_erstellt`: Eine Kundin hat gebucht.
