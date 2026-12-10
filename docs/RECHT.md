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
| Vercel | Hosting | offen (Vercel Inc., USA) | offen. Stand 10.12.2026: Projekt läuft im Hobby-Tarif. Der Vercel-AVV (vercel.com/legal/dpa) gilt laut Text nur für Pro und Enterprise, mit EU-Standardvertragsklauseln. Hobby ist laut Nutzungsbedingungen nur für private, nicht kommerzielle Nutzung erlaubt. Vor echten Kundinnen oder bezahlter Nutzung: Wechsel auf Pro (dann gilt der AVV automatisch) oder anderen Host. Entscheidung offen |
| Resend | Bestätigungs-Mails | offen | offen |
| PostHog (EU Cloud) | Nutzungszahlen, cookieless (siehe unten) | Daten in Frankfurt (Deutschland); Anbieter ist eine US-Firma | offen: selbst unterschreiben unter app.posthog.com/legal → „+ New“ → „Data Processing Agreement“ |
| UptimeRobot | Ausfall-Alarm: ruft die Live-Adresse alle 5 Minuten auf, mailt Lena bei Ausfall. Es fließen nur die öffentliche Adresse und Lenas Alarm-Mail-Adresse, keine Daten von Nutzerinnen | Anbieter UptimeRobot s. r. o., Bratislava (Slowakei, EU). Wo die Daten liegen, nennt der Anbieter nicht eindeutig | DPA ist laut Anbieter automatisch Teil der Nutzungsbedingungen (Abschnitt 2.2 des DPA, Stand 12/2026); eine gegengezeichnete Kopie nur auf Anfrage. Konto angelegt am 09.12.2026 (kostenloser Tarif), Testalarm erfolgreich |
| Cloudflare R2 | Dateien (z. B. Fotos), erst wenn die App Dateien speichert; noch nicht in Benutzung | Bucket mit EU-Jurisdiktion (`--jurisdiction eu`): Objekte werden laut Cloudflare nur in der EU gespeichert. Anbieter ist eine US-Firma (siehe unten) | Cloudflare-DPA (Version 6.4, Stand 04/2026) mit EU-Standardvertragsklauseln und Data Privacy Framework. Ob er bei Self-Serve automatisch gilt, ist offen: vor dem Konto bei Cloudflare klären bzw. im Dashboard nachsehen |

## PostHog im Detail (eingebaut am 09.12.2026)
- **Zweck:** Zählen, wie oft die Seite aufgerufen wird und ob die App genutzt wird (drei Ereignisse: `salon_angelegt`, `leistung_angelegt`, `buchung_erstellt`). Kein Tracking einzelner Personen.
- **Wo die Daten liegen:** EU Cloud (`eu.posthog.com`), laut PostHog in Frankfurt. **Ehrlich dazu:** PostHog ist ein US-Unternehmen. Die Daten liegen in der EU, der Anbieter sitzt nicht dort. Das gehört in die Datenschutzerklärung.
- **Was gesendet wird:** Seitenaufrufe (Adresse der Seite, Zeitpunkt, Browser und Gerätetyp). Die IP-Adresse wird kurz zur Bildung einer anonymen Kennung genutzt (cookielose Messung bei PostHog).
- **Was nicht gesendet wird:** keine Namen, keine E-Mails, keine Telefonnummern, kein `identify`, keine Personenprofile (`person_profiles: "never"`), keine Sitzungsaufzeichnung, keine automatische Klick-Erfassung.
- **Cookies und Browser-Speicher:** keine (`cookieless_mode: "always"`). Geprüft: `document.cookie`, `localStorage` und `sessionStorage` bleiben leer.
- **Eigene Adresse:** Die Anfragen laufen über `/_pt` auf der eigenen Seite (Reverse Proxy in `next.config.ts`), der Browser spricht nicht direkt mit PostHog.
- **Schalter:** Ohne `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` startet PostHog nicht und sendet nichts. Lokal (`.env.local`) steht ein Token, bei Vercel nicht. Die Live-Seite misst deshalb nichts.
- **Noch zu tun, bevor der Token bei Vercel eingetragen wird:**
  1. ERLEDIGT 09.12.2026: „Enable cookieless tracking“ in PostHog ist an, Testbesuch kam an.
  2. AVV unterschreiben (siehe Tabelle).
  3. ERLEDIGT 09.12.2026: Datenschutzerklärung ist live (`/datenschutz`). Der PostHog-Absatz erscheint automatisch, sobald beim Bauen ein Token vorhanden ist (`lib/site.ts`).
- **Die drei Ereignisse:** Die Funktion `zaehle()` steht in `lib/analytics.ts`, ist aber noch nirgends eingebaut, weil F1, F2 und F5 noch nicht existieren.

## Cloudflare R2 im Detail (geplant, Stand 09.12.2026)
- **Zweck:** Dateien der App ablegen (z. B. Fotos von Salons), nicht im Convex-Speicher. Heute speichert Schnittpunkt keine Dateien, und es gibt noch kein Convex. Nichts davon ist gebaut.
- **Land:** Bucket mit Jurisdiktion `eu` anlegen. Das ist eine Garantie von Cloudflare (Objekte bleiben in der EU), anders als die bloßen Standort-Hinweise (`weur`, `eeur`), die nur "best effort" sind. Die Jurisdiktion lässt sich **nach dem Anlegen nicht mehr ändern**. Zugriff per S3 nur über `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com`.
- **Ehrlich dazu:** Cloudflare ist eine US-Firma. Die Daten liegen in der EU, der Anbieter sitzt nicht dort. Das gehört in die Datenschutzerklärung, sobald R2 benutzt wird.
- **AVV:** Cloudflare-DPA, enthält EU-Standardvertragsklauseln (Abschnitt 6.2) und beruft sich auf das Data Privacy Framework (6.4). Offen: ob er bei Self-Serve ohne Unterschrift gilt, das im Dashboard prüfen.
- **Kurzlebige Dateien:** Ordner `tmp/` mit Löschregel nach 7 Tagen. Cloudflare löscht laut Doku in der Regel innerhalb von 24 Stunden nach Ablauf.
- **Schlüssel:** nur über den Key-Weg in die Convex-Umgebung (`R2_BUCKET`, `R2_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`), nie in den Code. Der API-Token bekommt nur "Object Read & Write" für diesen einen Bucket.
- **Personenbezug:** Salon-Fotos können Personen zeigen. Vor dem ersten Upload klären, welche Fotos erlaubt sind und wer einwilligt.
## Regeln
- Keine Namen und E-Mails an Analyse- oder Fehler-Dienste.
- Schriften werden selbst gehostet, nicht von Google geladen.
- Buchungsdaten werden nach 12 Monaten gelöscht (Vorschlag, bitte bestätigen).
- Jede Person kann ihre Daten einsehen und löschen lassen.
