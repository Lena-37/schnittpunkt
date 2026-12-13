import type { Metadata } from "next";
import { Rechtsseite } from "../_components/rechtsseite";
import { AgbText } from "./text";

export const metadata: Metadata = {
  title: "AGB und Widerruf · Schnittpunkt",
  description:
    "Allgemeine Geschäftsbedingungen, Widerrufsbelehrung und Muster-Widerrufsformular für das Salon-Abo von Schnittpunkt.",
  alternates: { canonical: "/agb" },
};

export default function Agb() {
  return (
    <Rechtsseite titel="AGB und Widerruf">
      <AgbText />
    </Rechtsseite>
  );
}
