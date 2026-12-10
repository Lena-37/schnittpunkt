import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAuthenticatedNextjs } from "@/lib/convexAuth";
import { Rechtsseite } from "../../_components/rechtsseite";
import { AbmeldenKnopf } from "./abmelden-knopf";
import { SalonBereich } from "./salon-bereich";

export const metadata: Metadata = {
  title: "Dein Salon · Schnittpunkt",
  robots: { index: false, follow: false },
};

// Geschützte Seite. Der Proxy schickt Abgemeldete schon weg. Hier wird zusätzlich auf dem
// Server geprüft, ob die Anmeldung wirklich gültig ist (Schlüssel gegen Convex geprüft).
export default async function MeinBereich() {
  if (!(await isAuthenticatedNextjs())) {
    redirect("/anmelden");
  }
  return (
    <Rechtsseite titel="Dein Salon">
      <SalonBereich />
      <AbmeldenKnopf />
    </Rechtsseite>
  );
}
