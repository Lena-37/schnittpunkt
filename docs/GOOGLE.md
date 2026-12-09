# Google und Suche

Stand: 09.12.2026

- Search Console: Property `https://schnittpunkt-swart.vercel.app` (URL-Praefix), bestaetigt per HTML-Tag.
- Der Tag steht in `app/layout.tsx` (`verification.google`). NICHT entfernen, sonst geht die Bestaetigung verloren.
- Sitemap `sitemap.xml` eingereicht. Erster Status: "Konnte nicht abgerufen werden". Das ist bei neuen Properties ueblich. Datei selbst geprueft: Status 200, application/xml, 3 Eintraege. Nach 1 bis 3 Tagen nochmal ansehen.
- Oeffentliche Seiten: Startseite, Impressum, Datenschutz. Gesperrt in robots: /admin, /app, /api, /_pt.
- Die Datenschutzerklaerung zeigt den PostHog-Absatz nur, wenn beim Bauen ein Token vorhanden ist (`lib/site.ts`, `messungAktiv`).
