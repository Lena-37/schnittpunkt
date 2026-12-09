import type { Metadata } from "next";
import { Rechtsseite } from "../_components/rechtsseite";
import { messungAktiv } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutz · Schnittpunkt",
  description:
    "Datenschutzerklärung von Schnittpunkt, einem Übungsprojekt: welche Daten beim Besuch der Seite anfallen und wer sie verarbeitet.",
  alternates: { canonical: "/datenschutz" },
};

// Entwurf, keine Rechtsberatung (siehe docs/RECHT.md). Der PostHog-Absatz erscheint nur,
// wenn die Messung wirklich aktiv ist (Token beim Bauen vorhanden).
export default function Datenschutz() {
  return (
    <Rechtsseite titel="Datenschutz">
      <p>
        Stand: 09.12.2026. Dies ist ein Entwurf für ein Übungsprojekt und keine Rechtsberatung.
      </p>

      <h2>Worum es geht</h2>
      <p>
        Schnittpunkt ist ein Übungsprojekt aus einer Weiterbildung. Es ist noch in Arbeit. Es gibt
        kein Konto, keine Buchung und kein Formular. Deshalb werden von Besucherinnen und Besuchern
        keine Namen, E-Mail-Adressen oder Telefonnummern erhoben.
      </p>

      <h2>Verantwortliche</h2>
      <p>
        Lena Stautmeister-Glowienka, Weizenweg 4, 33334 Gütersloh, E-Mail:
        Lena.Stautmeister-Glowienka@gmx.net
      </p>

      <h2>Hosting bei Vercel</h2>
      <p>
        Die Seite wird bei Vercel Inc. (USA) gehostet. Beim Aufruf speichert Vercel technisch
        notwendige Server-Daten, zum Beispiel die IP-Adresse, Datum und Uhrzeit, die aufgerufene
        Seite und den Browser. Das ist nötig, damit die Seite ausgeliefert werden kann und sicher
        bleibt (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse). Mit Vercel ist ein
        Auftragsverarbeitungsvertrag vorgesehen, der Abschluss ist noch offen.
      </p>

      <h2>Schriften</h2>
      <p>
        Die Schriften (Sora und Inter) liegen auf dem eigenen Server. Es werden keine Schriften
        von Google oder anderen Anbietern geladen.
      </p>

      <h2>Cookies</h2>
      <p>Diese Seite setzt keine Cookies und speichert nichts im Browser.</p>

      {messungAktiv ? (
        <>
          <h2>Reichweitenmessung mit PostHog</h2>
          <p>
            Um zu sehen, wie oft die Seite aufgerufen wird, nutzen wir PostHog (PostHog Inc.). Wir
            verwenden die EU-Cloud, die Daten werden laut Anbieter in Frankfurt am Main
            gespeichert. Der Anbieter ist ein Unternehmen mit Sitz in den USA.
          </p>
          <ul>
            <li>Die Messung läuft ohne Cookies und ohne Speicher im Browser.</li>
            <li>
              Es werden nur Seitenaufrufe gezählt (aufgerufene Adresse, Zeitpunkt, Browser- und
              Gerätetyp). Die IP-Adresse wird kurz genutzt, um eine anonyme Kennung zu bilden.
            </li>
            <li>
              Es gibt keine Personenprofile, keine Aufzeichnung deines Besuchs und keine Erfassung
              einzelner Klicks. Namen und E-Mail-Adressen werden nie übertragen.
            </li>
            <li>
              Die Anfragen laufen über die eigene Adresse dieser Seite, nicht direkt vom Browser zu
              PostHog.
            </li>
          </ul>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
            Auswertung der Nutzung). Mit PostHog besteht ein Auftragsverarbeitungsvertrag.
          </p>
        </>
      ) : (
        <>
          <h2>Reichweitenmessung</h2>
          <p>Es findet keine Reichweitenmessung statt.</p>
        </>
      )}

      <h2>Deine Rechte</h2>
      <p>Du hast das Recht auf:</p>
      <ul>
        <li>Auskunft über deine gespeicherten Daten,</li>
        <li>Berichtigung falscher Daten,</li>
        <li>Löschung,</li>
        <li>Einschränkung der Verarbeitung,</li>
        <li>Widerspruch gegen die Verarbeitung,</li>
        <li>Beschwerde bei einer Datenschutz-Aufsichtsbehörde.</li>
      </ul>
      <p>
        Für Gütersloh ist die Landesbeauftragte für Datenschutz und Informationsfreiheit
        Nordrhein-Westfalen zuständig. Schreib uns bei Fragen oder Wünschen an die E-Mail-Adresse
        oben.
      </p>
    </Rechtsseite>
  );
}
