// Zeit-Hilfen: Salons rechnen in deutscher Zeit (Europa/Berlin), gespeichert wird als UTC-Zeitstempel (ms).
// Öffnungszeiten sind Uhrzeiten ohne Datum (Minuten seit Mitternacht), das Datum kommt als "JJJJ-MM-TT".

const ZEITZONE = "Europe/Berlin";

const formatierer = new Intl.DateTimeFormat("en-US", {
  timeZone: ZEITZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function teile(ms: number) {
  const t: Record<string, number> = {};
  for (const p of formatierer.formatToParts(new Date(ms))) {
    if (p.type !== "literal") t[p.type] = Number(p.value);
  }
  return t;
}

// Abstand von Berlin zu UTC in Millisekunden zu einem Zeitpunkt (3.600.000 im Winter, 7.200.000 im Sommer).
function versatz(ms: number) {
  const t = teile(ms);
  const alsUtc = Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second);
  return alsUtc - Math.floor(ms / 1000) * 1000;
}

export const DATUM = /^\d{4}-\d{2}-\d{2}$/;

// Gibt es dieses Datum wirklich (kein 31. April)?
export function istEchtesDatum(datum: string) {
  if (!DATUM.test(datum)) return false;
  const [j, m, d] = datum.split("-").map(Number);
  const x = new Date(Date.UTC(j, m - 1, d));
  return x.getUTCFullYear() === j && x.getUTCMonth() === m - 1 && x.getUTCDate() === d;
}

// Heutiges Datum in Berlin als "JJJJ-MM-TT".
export function heuteBerlin(jetztMs: number) {
  const t = teile(jetztMs);
  return `${t.year}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}

// Datum plus n Tage als "JJJJ-MM-TT" (reine Kalenderrechnung).
export function plusTage(datum: string, n: number) {
  const [j, m, d] = datum.split("-").map(Number);
  const x = new Date(Date.UTC(j, m - 1, d + n));
  return `${x.getUTCFullYear()}-${String(x.getUTCMonth() + 1).padStart(2, "0")}-${String(x.getUTCDate()).padStart(2, "0")}`;
}

// 0 = Montag bis 6 = Sonntag.
export function wochentag(datum: string) {
  const [j, m, d] = datum.split("-").map(Number);
  return (new Date(Date.UTC(j, m - 1, d)).getUTCDay() + 6) % 7;
}

// Datum und Uhrzeit (Minuten seit Mitternacht) in Berlin als UTC-Zeitstempel.
export function berlinZuUtc(datum: string, minuten: number) {
  const [j, m, d] = datum.split("-").map(Number);
  const roh = Date.UTC(j, m - 1, d, 0, minuten);
  // Zweimal angleichen, damit die Sommerzeit-Grenze stimmt.
  let ergebnis = roh - versatz(roh);
  ergebnis = roh - versatz(ergebnis);
  return ergebnis;
}
