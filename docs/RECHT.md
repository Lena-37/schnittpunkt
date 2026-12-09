# RECHT · Datenschutz und Dienste

Stand: 09.12.2026 · Entwurf, keine Rechtsberatung. Vor dem echten Start von jemandem mit Datenschutz-Erfahrung prüfen lassen.

## Welche Daten die App speichert
| Wer | Daten | Wozu |
|---|---|---|
| Inhaberin, Mitarbeitende | Name, E-Mail | Anmeldung |
| Kundin | Vorname, E-Mail oder Telefon | Buchung bestätigen und erreichen |
| Salon | Name, Adresse, Leistungen, Öffnungszeiten | Betrieb |

Keine Gesundheitsdaten, keine Zahlungsdaten.

## Dienste (Auftragsverarbeitung)
Pro Dienst: Zweck, Land, AVV. „offen“ heißt: noch zu prüfen und abzuschließen.

| Dienst | Zweck | Land | AVV |
|---|---|---|---|
| Convex | Datenbank und Backend | offen (Region prüfen, EU wählen) | offen |
| Vercel | Hosting | offen | offen |
| Resend | Bestätigungs-Mails | offen | offen |
| PostHog (EU Cloud) | Nutzungszahlen, cookieless (siehe unten) | Daten in Frankfurt (Deutschland); Anbieter ist eine US-Firma | offen: selbst unterschreiben unter app.posthog.com/legal → „+ New“ → „Data Processing Agreement“ |
| Cloudflare R2 | Dateien, falls nötig | offen (EU-Beschränkung prüfen) | offen |

## PostHog im Detail (eingebaut am 09.12.2026)
- **Zweck:** Zählen, wie oft die Seite aufgerufen wird und ob die App genutzt wird (drei Ereignisse: `salon_angelegt`, `leistung_angelegt`, `buchung_erstellt`). Kein Tracking einzelner Personen.
- **Wo die Daten liegen:** EU Cloud (`eu.posthog.com`), laut PostHog in Frankfurt. **Ehrlich dazu:** PostHog ist ein US-Unternehmen. Die Daten liegen in der EU, der Anbieter sitzt nicht dort. Das gehört in die Datenschutzerklärung.
- **Was gesendet wird:** Seitenaufrufe (Adresse der Seite, Zeitpunkt, Browser und Gerätetyp). Die IP-Adresse wird kurz zur Bildung einer anonymen Kennung genutzt (cookielose Messung bei PostHog).
- **Was nicht gesendet wird:** keine Namen, keine E-Mails, keine Telefonnummern, kein `identify`, keine Personenprofile (`person_profiles: "never"`), keine Sitzungsaufzeichnung, keine automatische Klick-Erfassung.
- **Cookies und Browser-Speicher:** keine (`cookieless_mode: "always"`). Geprüft: `document.cookie`, `localStorage` und `sessionStorage` bleiben leer.
- **Eigene Adresse:** Die Anfragen laufen über `/_pt` auf der eigenen Seite (Reverse Proxy in `next.config.ts`), der Browser spricht nicht direkt mit PostHog.
- **Schalter:** Ohne `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` startet PostHog nicht und sendet nichts. Aktuell steht kein Token im Projekt.
- **Noch zu tun, bevor der Token bei Vercel eingetragen wird:**
  1. In PostHog unter Settings → Project → Web analytics „Enable cookieless tracking“ einschalten (sonst werden die Ereignisse ignoriert).
  2. AVV unterschreiben (siehe Tabelle).
  3. Datenschutzerklärung mit PostHog-Absatz veröffentlichen (Zweck, Land, Anbieter, Rechtsgrundlage berechtigtes Interesse, keine Cookies). Die Live-Seite hat noch keine.
- **Die drei Ereignisse:** Die Funktion `zaehle()` steht in `lib/analytics.ts`, ist aber noch nirgends eingebaut, weil F1, F2 und F5 noch nicht existieren.

## Regeln
- Keine Namen und E-Mails an Analyse- oder Fehler-Dienste.
- Schriften werden selbst gehostet, nicht von Google geladen.
- Buchungsdaten werden nach 12 Monaten gelöscht (Vorschlag, bitte bestätigen).
- Jede Person kann ihre Daten einsehen und löschen lassen.
