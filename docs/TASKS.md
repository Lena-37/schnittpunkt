# TASKS · Offene Aufgaben

Stand: 10.12.2026 · Aus den Funden in SICHERHEIT.md und RECHT.md.

## Sicherheit
- [ ] **CSP einführen:** Content-Security-Policy in `next.config.ts` ergänzen. Heikel, weil Next.js eigene Skripte nutzt und PostHog über `/_pt` läuft. Erst im „Nur melden“-Modus testen (`Content-Security-Policy-Report-Only`), dann scharf stellen.
- [ ] **Convex-Sicherheits-Check (Prompt 21):** sobald `convex/` existiert, mit dem Skill `convex-authz` prüfen. Danach den wichtigsten Fund beheben (Prompt 22).

## Convex (Grundlage steht seit 10.12.2026)
- [x] **Anmeldung, Backend** (Convex Auth, E-Mail-Link, Resend) steht seit 10.12.2026 im Dev-Projekt. Mails kommen mit der Test-Absenderadresse `onboarding@resend.dev`.
- [ ] **Anmeldung, Seiten:** Anmeldeseite, `/sign-in-with-link`, geschützte Seite `/app`, Verbindung der Seite mit Convex (Next.js, serverseitig). Danach funktionieren `requireIdentity` und Co. in `convex/lib/auth.ts` echt.
- [ ] **Eigene Domain** für Resend kaufen und bestätigen, bevor echte Salons sich anmelden (die Test-Absenderadresse stellt nur an Lenas eigene Adresse zu). Danach `SENDER_EMAIL` ändern.
- [ ] **Beim Produktions-Deployment** `RESEND_API_KEY`, `SENDER_EMAIL`, `SENDER_NAME` und `SITE_URL` neu setzen (jedes Deployment hat eigene Einstellungen).
- [ ] **Resend-AVV klären** (Resend ist US-Anbieter, die Mail-Adressen der Nutzerinnen gehen dorthin) und in RECHT.md eintragen.
- [ ] **Browser-Speicher der Anmeldung messen** (Cookies, `localStorage`, `sessionStorage` nach Anmeldung und während des Links) und Datenschutzerklärung und Wächter anpassen.
- [ ] **Erste Funktionen bauen** (F1 Salon anlegen, F2 Leistungen) und dabei immer die Hilfen aus `convex/lib/auth.ts` benutzen. Danach den Sicherheits-Check (Prompt 21) laufen lassen.
- [ ] **Produktions-Deployment in der EU anlegen**, bevor echte Daten kommen: `npx convex deployment create` mit Typ prod und Region `eu`. Die Region lässt sich später nicht ändern.
- [ ] **Buchungs-Spam-Schutz** (höchstens 5 Versuche pro Kontakt und Stunde) bei der Buchungsfunktion einbauen.
- [ ] **Seite mit Convex verbinden:** Dann kommt eine Verbindung zu einem fremden Server (`*.convex.cloud`) dazu. Vorher Datenschutz-Wächter (Erlaubt-Liste, Ordner `convex/` prüfen) und Datenschutzerklärung anpassen und klären, ob ein Cookie-Banner nötig wird.
- [ ] **Convex-AVV klären** (siehe RECHT.md), vor dem ersten echten Datensatz.

## Recht
- [ ] **Vercel:** Vor echten Kundinnen oder bezahlter Nutzung auf Pro wechseln (dann gilt der AVV) oder anderen Host wählen. Kosten in PREIS.md einrechnen.
- [ ] **PostHog:** AVV unterschreiben (app.posthog.com/legal), danach `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` bei Vercel eintragen.
- [ ] **Impressum und Datenschutz** mit einem Generator erzeugen und in `app/impressum/text.tsx` und `app/datenschutz/text.tsx` einfügen.
- [ ] **Löschfrist** für Buchungsdaten (Vorschlag: 12 Monate) bestätigen.
- [ ] **AVV für Convex, Resend und Cloudflare R2** abschließen, bevor der jeweilige Dienst genutzt wird.
- [ ] **Datenschutzseite prüfen lassen** von jemandem mit Datenschutz-Erfahrung, bevor echte Kundinnen buchen.

## Betrieb
- [ ] **Kleine Updates:** `tailwindcss` und `@tailwindcss/turbopack` von 4.3.3 auf 4.3.5.
- [ ] **Große Updates** (`typescript` 5 auf 7, `@types/node` 20 auf 26): nicht blind hochziehen, vorher testen.
- [ ] **Sicherheits-Header live prüfen** nach dem Push (Fund 1 aus SICHERHEIT.md).

## Produkt
- [ ] **Preis testen:** 19 Euro im Monat (PREIS.md) mit zwei bis drei echten Salons besprechen.

## F1 Salon anlegen (lokal fertig)
- [x] **Oberfläche mit echter Anmeldung getestet (10.12.2026):** Formular auf `/app`, Salon angelegt, abgemeldet (`/app` leitet um), mit zweitem Link wieder angemeldet, Salon ist noch da. Test-Salon gelöscht.
- [ ] **Mitarbeitende (F9)** später mit `requireSalonMember` in `convex/lib/auth.ts` (nutzt die Benutzer-ID, nicht die Sitzung).
- [ ] **Jede neue Convex-Funktion** den Sicherheits-Check wiederholen lassen (Skill `convex-authz`, danach Tests mit zwei Testpersonen wie in SICHERHEIT.md beschrieben).

## Vor dem Live-Gang der Anmeldung (Stand 10.12.2026)
- [ ] **Nicht pushen, bevor das erledigt ist:** `/anmelden` und `/app` brauchen bei Vercel die Einstellung `NEXT_PUBLIC_CONVEX_URL`. Ohne sie bricht die Anmeldeseite auf der Live-Seite ab.
- [ ] **Datenschutzerklärung anpassen** (Konto-Seiten: Cookie und Browser-Speicher, Convex in Irland, Resend in den USA, E-Mail-Adresse der Nutzerinnen). Text und Messwerte: `docs/RECHT.md`, Abschnitt „Messung der Anmeldung“.
- [ ] **Datenschutzerklärung zusätzlich für die Buchungsseite:** Kundinnen geben Name und E-Mail oder Telefonnummer ein, beides wird in Convex gespeichert (Zweck: dieser Termin). Die Seite baut im Browser eine Verbindung zu Convex auf (ohne Cookie). Aufbewahrungsdauer festlegen und löschen können. **Teil erledigt 14.12.2026:** 12 Monate nach dem Termin, automatische Löschung täglich (`convex/aufraeumen.ts`). Löschen auf Wunsch einzelner Kundinnen weiter nur per Anfrage an Lena.
- [x] **Mails an Kundinnen gebaut** (14.12.2026): gebucht, verschoben, abgesagt. Schalter `KUNDEN_MAILS` steht AUS. Einschalten erst mit eigener Domain, Schritte in docs/05-features/F8-termin-verschieben.md.
- [ ] **Eigene Domain** (Lena, 14.12.2026: „erst mal nicht“). Danach Resend-Absender, Mailtest /kuendigen, Kunden-Mails einschalten.
- [x] **Telefonnummer des Salons** (14.12.2026): optionales Feld `phone`, die Inhaberin setzt es unter /app (`salons.telefonSetzen`, nur eigener Salon). Angezeigt als Antipp-Link auf der Buchungsseite, auf der Termin-Seite und im Hinweis „Bitte ruf im Salon an“. Noch nicht von Lena am Handy getestet.
- [ ] **Datenschutz-Wächter** auf die Konto-Seiten abstimmen (er prüft nur eigenen Code, nicht das Verhalten der Anmelde-Bibliothek).
- [ ] **Entscheiden:** Soll die Anmeldung schon auf die Live-Seite, solange Resend nur an Lenas Adresse zustellt (Test-Absender, keine eigene Domain)?

## Testkasse (Stripe Sandbox, Stand 10.12.2026)
- [x] Backend gebaut und getestet: `convex/abo.ts` (Checkout), `convex/http.ts` (Webhook mit Signaturprüfung), Anzeige auf `/app` mit Hinweis „Testmodus“.
- [x] **Lena (erledigt 10.12.2026):** Stripe-Konto, Sandbox, Produkt „Salon-Abo“ (19 € monatlich) und eingeschränkten Schlüssel anlegen (Rechte: Checkout Sessions schreiben, Customers schreiben, Subscriptions lesen).
- [x] **Lena (erledigt 10.12.2026):** in Convex gesetzt: `STRIPE_API_KEY`, `STRIPE_PRICE_ID`, `STRIPE_WEBHOOK_SECRET`. Webhook-Adresse (Dev): `https://wooden-rook-982.eu-west-1.convex.site/stripe/webhook`, Ereignisse: `checkout.session.completed`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`.
- [x] Preis entschieden am 10.12.2026: **19 € im Monat** (Code, Stripe-Produkt und PREIS.md stimmen überein).
- [x] Testkauf mit Karte 4242 4242 4242 4242 im Browser: Abo wurde per Webhook aktiv (10.12.2026, lokal, Dev).
- [x] Kündigungs-Knopf auf `/app` gebaut und getestet (10.12.2026): „Abo kündigen“ mit Rückfrage, kündigt in Stripe zum Ende des bezahlten Monats (`cancel_at_period_end`). Dafür hat der Schlüssel jetzt Subscriptions: Schreiben.
- [ ] AGB, Widerruf-Zustimmung und Preis auf der Landingpage (siehe Prüfung in RECHT.md).
- [ ] Datenschutzerklärung und RECHT.md um Stripe ergänzen, AVV.
- [ ] Live-URL: Convex Production anlegen, Variablen dort und bei Vercel setzen (`NEXT_PUBLIC_CONVEX_URL`), Webhook-Adresse der Production eintragen.

- [x] Preisabschnitt (Variante B) auf der Landingpage gebaut (10.12.2026, lokal): `app/_components/preis.tsx`, Knopf „Abo starten“ führt über `/app` zur Testkasse. Noch zu prüfen: Handy und Laptop durch Lena.
- [x] Preisangabe geklärt (13./14.12.2026): Lena ist Kleinunternehmerin, „Endpreis, gemäß § 19 UStG ohne Umsatzsteuer“ steht auf der Landingpage, in /app und in den AGB. Stripe: keine Steuer einstellen.

## Nachtrag 11.12.2026: Entscheidung „auch Verbraucher“ (siehe RECHT.md)
- [x] Preis als Endpreis anzeigen (Landingpage, /app, AGB), erledigt 14.12.2026 mit Kleinunternehmerhinweis. Stripe-Produkt: ohne Steuer lassen.
- [ ] Widerrufsbelehrung und Muster-Widerrufsformular aus dem Generator, als Seite einbinden.
- [ ] Checkbox „Ich stimme dem sofortigen Beginn zu und weiß, dass ich mein Widerrufsrecht bei vollständiger Erfüllung verliere“ vor „Zahlungspflichtig bestellen“, Backend prüft die Zustimmung und speichert Zeitpunkt.
- [ ] AGB als Seite `/agb` (Platzhalter für Generator-Text), Link im Footer und vor dem Kauf.
- [ ] Kündigungsbutton ohne Anmeldung erreichbar (nach meinem Kenntnisstand § 312k BGB, prüfen lassen).
- [ ] Datenschutzerklärung aus dem Generator mit den Angaben aus RECHT.md einfügen.
- [ ] Bestätigungs-Mail mit Widerrufsbelehrung (F7, eigene Absender-Domain bei Resend).
- [ ] Löschung nach 12 Monaten und Auskunft/Löschung auf Anfrage umsetzen oder als manuellen Ablauf beschreiben.
