import type { Metadata } from "next";
import { Rechtsseite } from "../../_components/rechtsseite";
import { AnmeldeFormular } from "./formular";

export const metadata: Metadata = {
  title: "Anmelden · Schnittpunkt",
  robots: { index: false, follow: false },
};

export default function Anmelden() {
  return (
    <Rechtsseite titel="Anmelden">
      <p>
        Gib deine E-Mail-Adresse ein. Du bekommst einen Link, mit dem du dich anmeldest. Ein
        Passwort brauchst du nicht. Gibt es noch kein Konto, wird es mit dem ersten Link angelegt.
      </p>
      <AnmeldeFormular />
    </Rechtsseite>
  );
}
