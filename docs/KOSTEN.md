# KOSTEN · Was kostet Schnittpunkt im Betrieb?

Stand: 11.12.2026 · Entwurf. Die **Preise** habe ich am 11.12.2026 von den Preisseiten der Anbieter gelesen (Quellen unten). Die **Mengen** (wie viele Mails, Aufrufe, Seitenaufrufe ein Salon verursacht) sind **Annahmen, nicht gemessen**. Keine Steuer- und keine Rechtsberatung.

Zusammenhang: Einnahmen stehen in [PREIS.md](PREIS.md) (19 € pro Salon und Monat, Modell A). Der Kosten-Wächter (`docs/waechter/kosten.md`) prüft nur den Convex-Verbrauch, er enthält keine Preise.

## 1. Preise der Dienste (gelesen am 11.12.2026)

| Dienst | Plan | Preis | Wichtige Grenzen im Plan | Quelle |
|---|---|---|---|---|
| Vercel (Hosting der Seite) | Hobby | 0 $ | laut PREIS.md nur private, nicht kommerzielle Nutzung (auf der Preisseite nicht nachgeprüft) | vercel.com/pricing |
| Vercel | **Pro** | **20 $ im Monat** | 20 $ Nutzungsguthaben, 1 Mio. Anfragen, 100 GB Datenübertragung, 1 Mio. Funktionsaufrufe pro Monat | vercel.com/pricing |
| Convex (Datenbank, Backend) | Free & Starter | 0 $, darüber nutzungsabhängig | 1 Mio. Funktionsaufrufe, 0,5 GB Speicher, 1 GB Lesen/Schreiben (I/O), 1 GB Datenausgang pro Monat; **keine täglichen Backups** | convex.dev/pricing |
| Convex | Professional | 25 $ pro Entwickler/in und Monat | 25 Mio. Aufrufe, 50 GB Speicher, 50 GB I/O, 50 GB Ausgang; tägliche Backups, E-Mail-Support | convex.dev/pricing |
| Convex, Region **EU West (Irland)** (dort läuft Production) | Faktor **1,3** auf die Mehrverbrauchspreise | Starter, je Mehrverbrauch: 2,86 $ pro 1 Mio. Aufrufe; 0,286 $ pro GB Speicher; 0,286 $ pro GB I/O; 0,1716 $ pro GB Ausgang | convex.dev/pricing (Region „EU West (Ireland)“ gewählt) |
| Resend (E-Mails) | Free | 0 $ | 3.000 Mails im Monat **und höchstens 100 pro Tag** | resend.com/pricing |
| Resend | **Pro** | **20 $ im Monat** | 50.000 Mails im Monat, danach 0,90 $ pro 1.000 Mails, kein Tageslimit | resend.com/pricing |
| Resend | Scale | 90 $ im Monat | 100.000 Mails im Monat | resend.com/pricing |
| Stripe (Bezahlung) | Standard | **1,5 % + 0,25 €** pro Kartenzahlung (Standardkarten aus dem EWR) | | stripe.com/de/pricing |
| Stripe Billing (Abos) | Subscriptions | **0,7 %** des Abonnementvolumens | | stripe.com/de/pricing |

Hinweise: Vercel-, Convex- und Resend-Preise stehen in **US-Dollar**, Stripe in **Euro**. Ich rechne vorsichtig mit **1 $ = 1 €** (Wechselkurs nicht geprüft). Preise sind ohne Umsatzsteuer angegeben, eine Vorsteuer rechne ich nicht gegen.

## 2. Annahmen pro zahlendem Salon und Monat (nicht gemessen)

| Annahme | Wert | Warum |
|---|---|---|
| Buchungen pro Salon | 100 | grobe Schätzung für einen kleinen Salon |
| E-Mails pro Salon | 100 (Anmelde-Links und Bestätigungen zusammen) | die Bestätigungs-Mail (F7) ist noch **nicht gebaut**, bisher gehen nur Anmelde-Links raus |
| Convex-Funktionsaufrufe | 5.000 | ca. 50 pro Buchung, inklusive Kalender und Buchungsseite |
| Convex I/O und Datenausgang | je 0,02 GB | ca. 20 MB pro Salon |
| Convex Speicher | 0,001 GB | ca. 1 MB pro Salon nach einem Jahr |
| Vercel Seitenaufrufe | 600 mit je 0,15 MB | Buchungsseiten, Kalender, Verschieben |
| Zahlung | 19 € pro Salon und Monat über Karte, **ohne** Gratis-Probemonat gerechnet | PREIS.md |

## 3. Rechnung für 10, 100 und 1.000 Kunden (Kunde = zahlender Salon)

Alle Beträge pro Monat. Rechenweg: Stripe pro Salon = 19 € × 1,5 % + 0,25 € + 19 € × 0,7 % = 0,668 €. Convex Starter: nur der Teil über der Freigrenze. Resend: Free bis 3.000 Mails, danach Pro mit 20 $ plus 0,90 $ pro 1.000 Mails über 50.000.

| | 10 Kunden | 100 Kunden | 1.000 Kunden |
|---|---:|---:|---:|
| **Einnahmen** (19 € je Salon) | **190,00** | **1.900,00** | **19.000,00** |
| Vercel Pro | 20,00 | 20,00 | 20,00 |
| Convex Starter, EU (Mehrverbrauch) | 0,00 | 0,46 | 20,28 |
| Resend (Mails pro Monat: 1.000 / 10.000 / 100.000) | 0,00 (Free) | 20,00 (Pro) | 65,00 (Pro + 50.000 Mehrmails) |
| Stripe (0,668 € je Salon) | 6,68 | 66,80 | 668,00 |
| **Kosten gesamt** | **26,68** | **107,26** | **773,28** |
| **Übrig** (Einnahmen minus Kosten) | **163,32** | **1.792,74** | **18.226,72** |
| Kosten pro Kunde | 2,67 | 1,07 | 0,77 |
| Anteil der Kosten an den Einnahmen | 14,0 % | 5,6 % | 4,1 % |
| Größter Kostenposten | Vercel (20,00) | Stripe (66,80) | Stripe (668,00) |
| **Dienst, der als Nächstes Geld kostet** | Vercel (Pflicht ab Kunde 1) | Resend ab ca. 30 Kunden, Convex ab ca. 50 Kunden | Resend wächst am stärksten (65 statt 20) |
| *Mit Convex Professional statt Starter (25 $, tägliche Backups):* Kosten gesamt | 51,68 | 131,80 | 778,00 |
| *Dann übrig* | 138,32 | 1.768,20 | 18.222,00 |

**Limit pro Kunde gegen KI-Kosten:** Schnittpunkt hat **keine KI-Funktion**, deshalb gibt es hier keine KI-Kosten und kein KI-Limit, ich habe nichts erfunden. Schützt heute schon: höchstens 3 kommende Termine pro Kontakt (im Code der Buchungsseite). **Vorschlag, nicht gebaut:** eine Obergrenze für Mails pro Salon und Monat (zum Beispiel 300), falls Mails je teuer werden.

## 4. Erklärung in drei Sätzen

1. Bei 10 Kunden kostet der Betrieb etwa 27 € im Monat, und fast alles davon ist die feste Vercel-Gebühr von 20 $, die schon ab dem ersten zahlenden Salon fällig ist.
2. Danach wächst vor allem Resend (ab etwa 30 Kunden, wenn die 3.000 Gratis-Mails voll sind), während Stripe mit 0,668 € pro Salon den größten Block ausmacht, weil es sich nach dem Umsatz richtet, und Convex bis 100 Kunden fast nichts kostet.
3. Weil die festen Kosten sich verteilen, sinken die Kosten pro Kunde von etwa 2,67 € auf 0,77 €, und von den 19 € bleiben je Salon rund 16 bis 18 € übrig, bevor Steuern und die eigene Arbeitszeit abgezogen sind.

## 5. Unsicher oder noch nicht geprüft

- **Mengen sind geschätzt.** Echte Zahlen liefert erst der Betrieb: `npx convex insights --prod` und die Berichte des Kosten-Wächters.
- **Vercel Hobby:** Dass der Hobby-Tarif nicht kommerziell ist, steht in PREIS.md und RECHT.md, ich habe es auf der Preisseite nicht gefunden. Vor dem Start in den Nutzungsbedingungen von Vercel nachsehen.
- **Vercel-Grenzen:** Bei 1.000 Kunden liegen 600.000 Anfragen und 90 GB knapp unter den enthaltenen 1 Mio. und 100 GB. Ab etwa 1.100 Kunden kostet die Datenübertragung zusätzlich, der Preis dafür stand nicht auf der gelesenen Seite und ist **nicht eingerechnet**.
- **Resend Free hat ein Tageslimit von 100 Mails.** Bei 10 Kunden (1.000 Mails im Monat) reicht der Durchschnitt, Spitzen an einzelnen Tagen könnten es überschreiten.
- **Convex-Backups:** Der Plan Free & Starter enthält keine täglichen Backups. Für zahlende Salons ist Professional (25 $) sinnvoll, das zeigt die Zeile „Mit Convex Professional“. Das ist eine Empfehlung, keine Pflicht.
- **Stripe:** gerechnet ist die günstigste Kartenart (Standardkarten aus dem EWR). Andere Karten, Klarna oder SEPA haben andere Gebühren (SEPA-Lastschrift 0,35 € pro Zahlung laut Preisseite, aber der Checkout nutzt bisher Karten). Rückerstattungen und Streitfälle sind nicht eingerechnet.
- **Wechselkurs** (1 $ = 1 €) ist offen.
- **Umsatzsteuer, geklärt 13./14.12.2026:** Lena ist Kleinunternehmerin (§ 19 UStG). Die 19 € sind Endpreis ohne Umsatzsteuer, die Einnahmen in der Tabelle bleiben also voll. Kleinunternehmerinnen ziehen keine Vorsteuer ab: Wird auf eine Anbieter-Rechnung Umsatzsteuer erhoben (oder fällt sie per Reverse-Charge bei Lena an), sind die Kosten entsprechend höher als hier gerechnet. Nicht geprüft, mit der Steuerberatung klären.
- **Nicht dabei:** eigene Domain, Resend-Absender-Domain, PostHog (noch aus), Steuerberatung, Rechtstexte, Support-Zeit.
