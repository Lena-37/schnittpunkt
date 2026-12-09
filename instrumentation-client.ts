// PostHog (EU Cloud), datensparsam: docs/RECHT.md, docs/05-features/FEATURES.md.
// Next.js führt diese Datei im Browser aus, bevor die Seite bedienbar ist.
// Ohne Projekt-Token (NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) startet PostHog nicht und sendet nichts.
import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

if (token) {
  try {
    posthog.init(token, {
      // Anfragen laufen über die eigene Adresse (Reverse Proxy in next.config.ts)
      api_host: "/_pt",
      ui_host: "https://eu.posthog.com",

      // Keine Cookies, kein Speicher im Browser
      cookieless_mode: "always",

      // Keine Personenprofile, kein identify(): keine Namen, keine E-Mails
      person_profiles: "never",

      // Keine Aufzeichnung von Sitzungen, keine automatische Klick-Erfassung
      disable_session_recording: true,
      autocapture: false,

      // Seitenaufrufe zählen, auch beim Wechsel zwischen Seiten
      capture_pageview: "history_change",
    });
  } catch {
    // Messung darf die Seite nie kaputt machen
  }
}
