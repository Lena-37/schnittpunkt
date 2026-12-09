# Plan: Dateien in Cloudflare R2 (Prompt 17)

Stand: 09.12.2026. Status: **nur Plan, nichts gebaut.** Grund: Schnittpunkt hat noch kein Convex und speichert keine Dateien. Der Plan wird ausgefuehrt, sobald beides stimmt. Recht und Datenschutz: siehe `docs/RECHT.md`, Abschnitt "Cloudflare R2 im Detail".

## 1. Wann es losgeht (Voraussetzungen)
- Convex-Projekt steht (Region EU, AVV geklaert).
- Es gibt ein Feature, das Dateien braucht (z. B. Salon-Foto). Heute keins, siehe `docs/05-features/FEATURES.md`.
- Entscheidung zu Fotos mit Personen (Einwilligung) ist getroffen.

## 2. Ist-Stand der Dateien
- Schnittpunkt: keine Uploads im Code, kein Convex-Speicher. Belegung heute: 0 Byte.
- Beim Start erneut messen: Dashboard von Convex, Bereich "Files", Anzahl und Gesamtgroesse.

## 3. Schritte (Lena legt das Konto an, Claude macht den Rest)
1. **Lena:** Cloudflare-Konto anlegen, E-Mail bestaetigen, R2 aktivieren (verlangt eine Zahlungsmethode; der Gratis-Rahmen reicht fuer den Anfang, Limits vorher in der Preisseite nachlesen).
2. **Claude:** wrangler pruefen/installieren (nur nach Lenas Ja), Anmeldung ueber `npx wrangler login` (Browser, Lena klickt).
3. **Bucket mit EU-Jurisdiktion** anlegen. Nicht nachtraeglich aenderbar, daher gleich richtig:
   `npx wrangler r2 bucket create schnittpunkt-dateien --jurisdiction eu`
4. **Loeschregel fuer `tmp/`** (7 Tage). Belegter Weg ueber Datei, `set` ersetzt alle Regeln, also bestehende mitnehmen:
   ```json
   { "rules": [ { "ID": "tmp-nach-7-tagen", "Status": "Enabled",
       "Filter": { "Prefix": "tmp/" }, "Expiration": { "Days": 7 } } ] }
   ```
   `npx wrangler r2 bucket lifecycle set schnittpunkt-dateien --file lifecycle.json`
   (Die genauen Flags fuer `lifecycle add` sind in der Doku nicht aufgefuehrt, daher der Datei-Weg.) Loeschung erfolgt laut Doku meist binnen 24 h nach Ablauf.
5. **CORS** am Bucket: nur GET und PUT, nur die eigene Adresse (kein `*`).
6. **API-Token** im Dashboard: "Object Read & Write", nur fuer diesen Bucket. Die vier Werte gehen ueber den Key-Weg (Lena tippt sie selbst im eigenen Terminal) in die Convex-Umgebung:
   `R2_BUCKET`, `R2_ENDPOINT` (mit `.eu.`!), `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`. Nie in Code, Chat oder Git.
7. **Komponente** `@convex-dev/r2`: `npm install @convex-dev/r2`, in `convex/convex.config.ts` einbinden, Client `new R2(components.r2)`.
8. **Test:** ein Upload, Datei im Cloudflare-Dashboard unter R2, dann Bucket, ansehen. Ein zweiter Test mit einer Datei unter `tmp/`, Regel im Dashboard sichtbar.
9. **Doku:** RECHT.md Stand aktualisieren, AVV-Status eintragen, Datenschutzerklaerung um R2 ergaenzen.

## 4. Kosten
Eintrag im Kosten-Waechter (`docs/waechter/kosten.md`) ergaenzen, sobald das Konto existiert: Speicher, Anfragen, Gratis-Rahmen. Ausgehender Datenverkehr ist bei R2 laut Cloudflare kostenlos (vor Start auf der Preisseite pruefen).

## 5. Was bewusst offen bleibt
- Ob der Cloudflare-DPA bei Self-Serve automatisch gilt oder unterschrieben werden muss: im Dashboard pruefen.
- Welche Dateien ueberhaupt gespeichert werden (Zweck, Aufbewahrung, Loeschung auf Wunsch).
