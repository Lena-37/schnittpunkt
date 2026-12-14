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
| Convex | Datenbank und Backend (angelegt am 10.12.2026, noch ohne Daten, die Seite spricht noch nicht mit Convex) | EU: Irland (`aws-eu-west-1`), Projekt `schnittpunkt`. Region ist nach dem Anlegen nicht änderbar. Anbieter-Sitz noch nicht geprüft | AVV als Download unter https://www.convex.dev/legal/dpa. Ob er automatisch gilt oder unterschrieben werden muss: offen, vor dem ersten echten Datensatz klären |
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
- **Datenschutz-Wächter** (`scripts/pruefe-datenschutz.mjs`, läuft vor jedem Build und von Hand mit `npm run pruefe`): schlägt fehl bei Cookies, `localStorage`, `sessionStorage`, `iframe`, Video, Google-Schriften, fremden Adressen oder PostHog ohne cookielose Einstellung. Erlaubte Adressen stehen oben im Skript. Ausnahme für eine Zeile: `pruefe-ok` als Kommentar dahinter, und hier begründen. Nach einer Ausnahme zuerst klären, ob ein Cookie-Banner nötig wird.
- Buchungsdaten werden 12 Monate nach dem Termin automatisch gelöscht (bestätigt von Lena 14.12.2026, `convex/aufraeumen.ts`, täglich).
- Jede Person kann ihre Daten einsehen und löschen lassen.

## Die vier Listen auf einen Blick (Stand 10.12.2026, nur Fakten aus Code und Live-Seite, Unsicheres ist markiert)

### 1. Dienste, die Daten bekommen
| Dienst | Zweck | Land | AVV-Link |
|---|---|---|---|
| Vercel | Hosting (IP-Adresse, Zeit, Seite, Browser im Server-Protokoll) | USA (Vercel Inc.) | https://vercel.com/legal/dpa (gilt nur für Pro und Enterprise, Projekt läuft auf Hobby) |
| UptimeRobot | Ausfall-Alarm, nur öffentliche Adresse und Lenas Mail | Slowakei (EU), Speicherort unklar | im Anbieter-DPA enthalten, Link nicht geprüft |
| PostHog | Seitenaufrufe zählen, **aktuell aus** (kein Token bei Vercel) | Daten in Frankfurt, Anbieter in den USA | app.posthog.com/legal, noch nicht unterschrieben |
| Convex, Resend, Cloudflare R2 | **noch nicht im Einsatz** | offen | Links noch nicht geprüft, AVV offen |

### 2. Was die App im Browser speichert
- **Nichts.** Die Live-Seite sendet keinen `Set-Cookie`-Header, im Code kommen weder `cookie` noch `localStorage` noch `sessionStorage` vor. PostHog ist cookielos (`cookieless_mode: "always"`), und laut Messung vom 09.12. blieben Cookies und Speicher leer.
- Unsicher: Sobald es eine Anmeldung gibt (Convex Auth), kommt ein Sitzungs-Cookie dazu. Das ist dann technisch notwendig, gehört aber in die Datenschutzerklärung.

### 3. Was die Seite von fremden Servern lädt
- **Nichts.** Im Live-HTML steht nur die eigene Adresse. Schriften (Sora, Inter) sind lokal über `next/font/local`. Keine Videos, keine Karten.
- Statistik: PostHog läuft, wenn aktiv, über die eigene Adresse `/_pt` (Weiterleitung in `next.config.ts`). Der Browser spricht nicht selbst mit PostHog.

### 4. Welche Daten gespeichert werden
- **Heute:** keine Daten von Besucherinnen oder Nutzerinnen in der App. Nur technische Server-Protokolle bei Vercel.
- **Geplant** (siehe Tabelle oben): Name und E-Mail der Inhaberin, bei Kundinnen Vorname und E-Mail oder Telefon.
- **Gesundheitsdaten:** keine vorgesehen.
- **Daten von Kindern:** nicht gezielt vorgesehen. Unsicher: Eine Kundin könnte für ein Kind buchen (z. B. Kinderhaarschnitt) und dessen Vornamen eintragen. Das ist nicht ausgeschlossen und zu prüfen.
- Keine Rechtsberatung.

### Messung der Anmeldung (10.12.2026, lokal, Chrome-Fenster der App)
Gemessen mit `document.cookie`, `localStorage` und `sessionStorage`. Nur die Konto-Seiten (`/anmelden`, `/sign-in-with-link`, `/app`) sind betroffen, die öffentlichen Seiten bleiben ohne Cookie und ohne Speicher.
- **Vor dem Anmelden:** nichts.
- **Nach dem Anfordern des Links:** `localStorage` enthält `__convexAuthEmailMagicLinkSecret_…` (Geheimnis für genau diesen Vorgang, damit der Link nur in diesem Browser funktioniert).
- **Nach der Anmeldung:** `localStorage` enthält `__convexAuthJWT_…` (kurzlebiger Zugangsschlüssel), das Geheimnis ist weg. Der langlebige Erneuerungsschlüssel liegt laut Convex-Doku in einem `httpOnly`-Cookie. Der Name des Cookies ist nicht gemessen, weil JavaScript es nicht sehen darf (in den Browser-Entwicklerwerkzeugen nachsehen).
- **Nach dem Abmelden:** `localStorage` leer, `/app` leitet auf `/anmelden` um. Ob das Cookie dabei auch entfernt wird, ist nicht gemessen.
- **Einordnung (keine Rechtsberatung):** Das ist für die gewünschte Anmeldung technisch notwendig und braucht nach meiner Einschätzung keine Einwilligung (§ 25 Abs. 2 TDDDG). Es muss aber in der Datenschutzerklärung stehen, sobald die Anmeldung live ist. Unsicher: ob jemand mit Datenschutz-Erfahrung das genauso sieht.
- **Mail-Versand:** Die E-Mail-Adresse geht an Resend (USA, Test-Absenderadresse `onboarding@resend.dev`) und an Convex (Irland). AVV mit Resend noch offen.

## Prüfung des Bezahlwegs (10.12.2026, nur geprüft, nichts geändert)
Ergebnis: **Es gibt noch keinen Bezahlweg.** Im Code (`app/`, `components/`, `lib/`, `convex/`) kommen weder Stripe noch Checkout, Webhook, Abo, Preis oder Euro-Beträge vor. In der Convex-Umgebung stehen nur `RESEND_API_KEY`, `SENDER_EMAIL`, `SENDER_NAME`, `SITE_URL`. Die Punkte gelten damit für den **geplanten** Ablauf. Keine Rechtsberatung, vor dem Start prüfen lassen.

| Nr. | Prüfpunkt | Ergebnis | Beleg |
|---|---|---|---|
| 1 | Bestell-Knopf „zahlungspflichtig bestellen“ oder ebenso eindeutig | **fehlt** | Kein Bestell-Knopf im Code. Der geplante Knopf „Salon-Abo starten“ wäre für sich **nicht** eindeutig genug und muss „zahlungspflichtig bestellen“ heißen |
| 2 | Kündigungs-Knopf bei Abos | **erfüllt (Stand 10.12.2026, Sandbox)** | Knopf „Abo kündigen“ mit Rückfrage auf `/app` (`app/(konto)/app/abo-bereich.tsx`), im Test wurde das Abo zum Periodenende gekündigt. Vorher: Keine Kündigungsfunktion. Für Verträge im Netz mit Verbrauchern ist ein Kündigungs-Knopf Pflicht. Ob das bei reinen Salon-Kunden (Unternehmen) gilt, ist **unklar**, besser trotzdem einbauen (Stripe-Kundenportal oder eigener Knopf) |
| 3 | Ausdrückliche Zustimmung zum Widerruf und Bestätigung vor dem Start | **fehlt** | Kein Ablauf vorhanden. Ob ein Widerrufsrecht besteht, hängt davon ab, ob Salons als Verbraucher oder Unternehmen kaufen: **unklar**, vor dem Start klären (AGB) |
| 4 | Impressum, Datenschutz und Preis vor dem Kauf sichtbar | **teils** | Impressum und Datenschutz sind erfüllt: Links im Footer jeder Seite (`app/layout.tsx`), beide Seiten antworten mit 200. Der **Preis fehlt**: Die Seite nennt keinen Betrag. Der Preis ist seit 10.12.2026 festgelegt (19 € im Monat), steht aber noch nicht auf der Landingpage |

Offen vor dem Start: Verbraucher oder Unternehmen als Kunden klären, AGB, Preisangabe mit oder ohne Umsatzsteuer, Datenschutzerklärung um Stripe ergänzen.

## Entscheidung vom 11.12.2026: Auch Verbraucher dürfen das Abo kaufen
Lena hat entschieden: Das Abo darf auch von Einzelpersonen (Verbrauchern) gekauft werden, nicht nur von Salons als Unternehmen. Keine Rechtsberatung. Nach meinem Kenntnisstand folgt daraus (vor dem Start von jemandem mit Erfahrung prüfen lassen):

| Was | Stand im Projekt |
|---|---|
| Bestell-Knopf „zahlungspflichtig bestellen“ | erfüllt (Knopf „Zahlungspflichtig bestellen (19 € im Monat)“ auf /app) |
| Preis als **Endpreis** angeben | erledigt 13.12.2026: Lena ist Kleinunternehmerin, Hinweis „gemäß § 19 UStG keine Umsatzsteuer“ in AGB und auf /app, seit 14.12.2026 auch im Preisabschnitt der Landingpage. Stripe: keine Steuer einstellen. Nicht prüfbar von mir: ob die Anmeldung als Kleinunternehmerin beim Finanzamt gilt |
| Widerrufsbelehrung und Muster-Widerrufsformular | Entwurf steht seit 13.12.2026 auf /agb (nicht aus dem Generator, prüfen lassen) |
| **Ausdrückliche Zustimmung** zum sofortigen Beginn und zum Verlust des Widerrufsrechts (Checkbox vor dem Kauf-Knopf) | gebaut 13.12.2026: Knopf bleibt ohne Haken aus, das Backend lehnt ohne Zustimmung ab und speichert den Zeitpunkt (`widerrufZugestimmtAm`) |
| Bestätigung des Vertrags auf einem dauerhaften Datenträger (Mail mit Widerrufsbelehrung) | fehlt (kommt mit F7 Mails, Resend-Absender-Domain nötig) |
| AGB und Hinweis auf Verbraucherschlichtung | Entwurf auf /agb seit 13.12.2026, im Fuß verlinkt |
| **Kündigungsbutton** | Seit 13.12.2026: Link „Verträge hier kündigen“ im Fuß jeder Seite, Seite /kuendigen ohne Anmeldung, Eingangsbestätigung per Mail mit Datum und Uhrzeit, Kündigung wird von Lena geprüft und bei Stripe ausgeführt (nicht automatisch). Frühere Notiz: Knopf „Abo kündigen“ liegt hinter der Anmeldung. Nach meinem Kenntnisstand verlangt § 312k BGB für Verbraucherverträge im Internet einen Kündigungsbutton, der **ohne Anmeldung** erreichbar ist (Knopf „Verträge hier kündigen“ plus Bestätigungsseite). **Vermutlich Lücke, prüfen lassen** |

## Angaben für den Datenschutz-Generator (Stand 11.12.2026, nur Fakten aus Code und Einstellungen, Unsicheres markiert)
**Verantwortliche:** wie im Impressum.

**Dienste, die Daten bekommen:**
| Dienst | Zweck | Welche Daten | Land |
|---|---|---|---|
| Vercel | Hosting der Seite | IP-Adresse, Zeit, aufgerufene Seite, Browser (Server-Protokoll) | USA (Vercel Inc.). Hobby-Tarif: AVV gilt nur für Pro, siehe oben |
| Convex | Datenbank und Backend, Anmeldung | alle gespeicherten Daten (unten) | EU: Irland (`eu-west-1`). Anbieter-Sitz nicht geprüft |
| Resend | Versand der Anmelde-Mails (später Bestätigungen) | E-Mail-Adresse der Inhaberin, Mail-Inhalt | USA, Test-Absender `onboarding@resend.dev`, AVV offen |
| Stripe | Bezahlung des Abos | E-Mail, Zahlungsdaten (nur bei Stripe, nie bei uns), Kunden- und Abo-Kennung | Anbieter-Sitz nicht geprüft (Stripe Payments Europe in Irland, Stripe Inc. USA, zu prüfen) |
| UptimeRobot | Ausfall-Alarm | nur öffentliche Adresse, Lenas Alarm-Mail (keine Nutzerdaten) | Slowakei (EU) |
| PostHog | Seitenaufrufe zählen | **aktuell aus**, nicht in die Erklärung aufnehmen, solange kein Token bei Vercel steht | EU (Frankfurt), US-Anbieter |

**Welche Daten gespeichert werden:**
- **Inhaberin:** E-Mail-Adresse (Anmeldung).
- **Salon:** Name, Adresse, Buchungskürzel, Leistungen (Name, Dauer, Preis), Öffnungszeiten.
- **Kundin bei einer Buchung:** Name, E-Mail oder Telefon, gebuchte Leistung, Zeitpunkt, persönlicher Link-Schlüssel (für „Termin verschieben“).
- **Abo:** Stripe-Kunden- und Abo-Kennung, Status (aktiv, gekündigt). Keine Kartendaten.
- **Keine Gesundheitsdaten.** Daten von Kindern sind nicht ausgeschlossen (eine Kundin kann den Vornamen eines Kindes eintragen).

**Cookies und Browser-Speicher:** Öffentliche Seiten: nichts. Nur Anmeldung und `/app`: `localStorage` mit kurzlebigem Zugangsschlüssel (`__convexAuthJWT_…`) und während der Anmeldung einem einmaligen Geheimnis (`__convexAuthEmailMagicLinkSecret_…`), dazu ein `httpOnly`-Cookie für die Sitzung (Name nicht gemessen). Technisch notwendig.

**Speicherdauer:** Buchungsdaten **12 Monate nach dem Termin** (bestätigt 14.12.2026). Automatische Löschung jede Nacht um 03:15 UTC (`convex/crons.ts` → `convex/aufraeumen.ts`), auch abgesagte Termine. Rechnungs- und Zahlungsdaten: gesetzliche Aufbewahrungsfristen (bei Stripe und in der Buchführung).

**Drittländer:** Vercel, Resend und Stripe können Daten in die USA übertragen (Standardvertragsklauseln oder Data Privacy Framework, je Anbieter prüfen).

**Rechte der Betroffenen:** Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Übertragbarkeit, Beschwerde bei der Aufsichtsbehörde. **Achtung: Einsicht und Löschung gibt es nur per Anfrage an Lena, ein Knopf dafür ist nicht gebaut.**
