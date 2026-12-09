// Die öffentliche Adresse der Seite. Auf Vercel kommt sie aus der eigenen Produktions-Adresse
// des Projekts, damit nie eine falsche von Hand steht. Lokal gilt die Live-Adresse als Ersatz.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://schnittpunkt-swart.vercel.app";

// Ist PostHog aktiv? Nur wenn beim Bauen ein Projekt-Token vorhanden ist (siehe instrumentation-client.ts).
// Die Datenschutzerklärung richtet sich danach, damit sie nie etwas anderes sagt als die Seite tut.
export const messungAktiv = Boolean(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN);
