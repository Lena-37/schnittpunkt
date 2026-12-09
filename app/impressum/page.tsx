import type { Metadata } from "next";
import { Rechtsseite } from "../_components/rechtsseite";

export const metadata: Metadata = {
  title: "Impressum · Schnittpunkt",
  description: "Impressum von Schnittpunkt, einem Übungsprojekt: Verantwortliche und Kontakt.",
  alternates: { canonical: "/impressum" },
};

export default function Impressum() {
  return (
    <Rechtsseite titel="Impressum">
      <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</p>

      <h2>Verantwortlich</h2>
      <p>
        Lena Stautmeister-Glowienka
        <br />
        Weizenweg 4
        <br />
        33334 Gütersloh
      </p>

      <h2>Kontakt</h2>
      <p>E-Mail: Lena.Stautmeister-Glowienka@gmx.net</p>

      <h2>Hinweis</h2>
      <p>
        Schnittpunkt ist ein Übungsprojekt aus einer Weiterbildung. Es ist noch in Arbeit, es
        können keine Termine gebucht werden, und es werden keine Daten von Kundinnen verarbeitet.
      </p>
    </Rechtsseite>
  );
}
