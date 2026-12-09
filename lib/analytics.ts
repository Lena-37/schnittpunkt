// Die drei Ereignisse aus docs/05-features/FEATURES.md. Sie zeigen, ob die App wirklich genutzt wird.
// Ohne Namen, ohne E-Mails, ohne Eigenschaften: nur "es ist passiert".
//
// Noch nirgends aufgerufen, weil F1, F2 und F5 noch nicht gebaut sind. Einbauen, sobald sie laufen:
//   salon_angelegt     nach dem Anlegen des Salons (F1)
//   leistung_angelegt  nach der ersten eingetragenen Leistung (F2)
//   buchung_erstellt   wenn eine Kundin gebucht hat (F5)
import posthog from "posthog-js";

export type Ereignis = "salon_angelegt" | "leistung_angelegt" | "buchung_erstellt";

export function zaehle(ereignis: Ereignis): void {
  if (typeof window === "undefined") return; // nur im Browser
  try {
    posthog.capture(ereignis);
  } catch {
    // Messung darf nie etwas kaputt machen
  }
}
