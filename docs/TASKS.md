# TASKS · Offene Aufgaben

Stand: 10.12.2026 · Aus den Funden in SICHERHEIT.md und RECHT.md.

## Sicherheit
- [ ] **CSP einführen:** Content-Security-Policy in `next.config.ts` ergänzen. Heikel, weil Next.js eigene Skripte nutzt und PostHog über `/_pt` läuft. Erst im „Nur melden“-Modus testen (`Content-Security-Policy-Report-Only`), dann scharf stellen.
- [ ] **Convex-Sicherheits-Check (Prompt 21):** sobald `convex/` existiert, mit dem Skill `convex-authz` prüfen. Danach den wichtigsten Fund beheben (Prompt 22).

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
