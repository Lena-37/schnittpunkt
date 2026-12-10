// Gemeinsame Hilfen für Zeit- und Preisanzeige auf den öffentlichen Seiten (alles in Berliner Zeit).
const ZEITZONE = "Europe/Berlin";

// Heutiges Datum in Berlin als "JJJJ-MM-TT".
export function heute() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: ZEITZONE }).format(new Date());
}

export function plusTage(datum: string, n: number) {
  const [j, m, d] = datum.split("-").map(Number);
  return new Date(Date.UTC(j, m - 1, d + n)).toISOString().slice(0, 10);
}

export function uhrzeit(ms: number) {
  return new Date(ms).toLocaleTimeString("de-DE", { timeZone: ZEITZONE, hour: "2-digit", minute: "2-digit" });
}

export function langesDatum(ms: number) {
  return new Date(ms).toLocaleDateString("de-DE", {
    timeZone: ZEITZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function euro(cents: number) {
  return (cents / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}

export function dauerText(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} Min.`;
  return m === 0 ? `${h} Std.` : `${h} Std. ${m} Min.`;
}
