import type { Metadata } from "next";
import { Rechtsseite } from "../_components/rechtsseite";
import { DatenschutzText } from "./text";

export const metadata: Metadata = {
  title: "Datenschutz · Schnittpunkt",
  description:
    "Datenschutzerklärung von Schnittpunkt, einem Übungsprojekt: welche Daten beim Besuch der Seite anfallen und wer sie verarbeitet.",
  alternates: { canonical: "/datenschutz" },
};

// Den Text pflegst du in ./text.tsx (Platzhalter für den Generator-Text).
export default function Datenschutz() {
  return (
    <Rechtsseite titel="Datenschutz">
      <DatenschutzText />
    </Rechtsseite>
  );
}
