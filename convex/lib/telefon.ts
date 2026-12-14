// Telefonnummer des Salons (für „Bitte ruf im Salon an“). Öffentliche Geschäftsangabe, keine Kundendaten.
// Erlaubt: Ziffern, Leerzeichen, +, -, /, Klammern. 6 bis 15 Ziffern, höchstens 30 Zeichen.

const ERLAUBT = /^\+?[0-9 ()\/-]+$/;

// Gibt die bereinigte Anzeige-Form zurück, "" zum Löschen, oder null, wenn die Nummer ungültig ist.
export function telefonPruefen(eingabe: string): string | null {
  const t = eingabe.trim().replace(/\s+/g, " ");
  if (t === "") return "";
  if (t.length > 30 || !ERLAUBT.test(t)) return null;
  const ziffern = t.replace(/\D/g, "").length;
  if (ziffern < 6 || ziffern > 15) return null;
  return t;
}

// Für den tel:-Link: nur + und Ziffern.
export function telLink(telefon: string): string {
  return "tel:" + telefon.replace(/[^0-9+]/g, "");
}
