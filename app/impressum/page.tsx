import type { Metadata } from "next";
import { Rechtsseite } from "../_components/rechtsseite";
import { ImpressumText } from "./text";

export const metadata: Metadata = {
  title: "Impressum · Schnittpunkt",
  description: "Impressum von Schnittpunkt, einem Übungsprojekt: Verantwortliche und Kontakt.",
  alternates: { canonical: "/impressum" },
};

// Den Text pflegst du in ./text.tsx (Platzhalter für den Generator-Text).
export default function Impressum() {
  return (
    <Rechtsseite titel="Impressum">
      <ImpressumText />
    </Rechtsseite>
  );
}
