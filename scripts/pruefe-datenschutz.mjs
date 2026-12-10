// Datenschutz-Wächter: schlägt fehl, wenn im Code etwas steht, das ein Cookie-Banner nötig machen
// könnte (siehe docs/RECHT.md, Abschnitt "Regeln"). Läuft vor jedem Build (npm run build) und
// von Hand mit: npm run pruefe
//
// Ausnahme für eine einzelne Zeile: am Zeilenende "pruefe-ok" als Kommentar schreiben
// und in docs/RECHT.md begründen, warum es nötig ist.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";

const wurzel = process.cwd();
const ordner = ["app", "components", "lib", "public"];
const einzelDateien = ["instrumentation-client.ts", "next.config.ts", "proxy.ts", "middleware.ts"];
const endungen = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".html", ".svg"]);

// Adressen, die vorkommen dürfen (eigene Seite, XML-Namensraum, PostHog über die eigene Weiterleitung)
const erlaubteHosts = new Set([
  "schnittpunkt-swart.vercel.app",
  "localhost",
  "www.w3.org",
  "eu.i.posthog.com",
  "eu-assets.i.posthog.com",
  "eu.posthog.com",
]);

// Muster, die nichts im Browser speichern oder von fremden Servern laden dürfen
const verboten = [
  [/document\.cookie/, "Cookie wird gesetzt oder gelesen"],
  [/\blocalStorage\b/, "localStorage wird benutzt"],
  [/\bsessionStorage\b/, "sessionStorage wird benutzt"],
  [/\bindexedDB\b/, "indexedDB wird benutzt"],
  [/<iframe\b/i, "iframe (eingebettete fremde Inhalte)"],
  [/<video\b/i, "Video-Element"],
  [/<script\b[^>]*\bsrc=/i, "Skript von einer Adresse geladen"],
  [/next\/font\/google/, "Google-Schriften (Anfrage an Google). Stattdessen next/font/local"],
  [/@import\s+url\(/i, "CSS lädt etwas von einer Adresse"],
];

function sammle(pfad, ergebnis) {
  if (!existsSync(pfad)) return;
  const info = statSync(pfad);
  if (info.isDirectory()) {
    for (const name of readdirSync(pfad)) sammle(join(pfad, name), ergebnis);
  } else if (endungen.has(extname(pfad))) {
    ergebnis.push(pfad);
  }
}

const dateien = [];
for (const o of ordner) sammle(join(wurzel, o), dateien);
for (const d of einzelDateien) sammle(join(wurzel, d), dateien);

const funde = [];
for (const datei of dateien) {
  const name = relative(wurzel, datei).replaceAll("\\", "/");
  const text = readFileSync(datei, "utf8");
  const zeilen = text.split(/\r?\n/);

  zeilen.forEach((zeile, i) => {
    if (zeile.includes("pruefe-ok")) return;
    for (const [muster, grund] of verboten) {
      if (muster.test(zeile)) funde.push(`${name}:${i + 1}  ${grund}`);
    }
    // Fremde Adressen (auch in url(...), src, href, fetch). Reine Kommentarzeilen zählen nicht:
    // ein Link in einem Kommentar lädt nichts.
    if (/^\s*(\/\/|\/\*|\*)/.test(zeile)) return;
    for (const m of zeile.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
      const host = m[1].toLowerCase();
      if (!erlaubteHosts.has(host)) funde.push(`${name}:${i + 1}  fremde Adresse: ${host}`);
    }
  });

  // PostHog nur in der datensparsamen Einstellung
  if (text.includes("posthog.init")) {
    if (!/cookieless_mode:\s*"always"/.test(text)) {
      funde.push(`${name}  PostHog ohne cookieless_mode: "always" (würde Cookies setzen)`);
    }
    if (!/person_profiles:\s*"never"/.test(text)) {
      funde.push(`${name}  PostHog ohne person_profiles: "never" (würde Personenprofile bilden)`);
    }
  }
}

if (funde.length > 0) {
  console.error("\nDatenschutz-Wächter: das könnte ein Cookie-Banner nötig machen:\n");
  for (const f of funde) console.error("  - " + f);
  console.error(
    "\nRegeln und Ausnahmen: docs/RECHT.md. Prüfung von Hand: npm run pruefe\n",
  );
  process.exit(1);
}

console.log(`Datenschutz-Wächter: ${dateien.length} Dateien geprüft, nichts gefunden.`);
