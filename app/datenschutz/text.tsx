import { messungAktiv } from "@/lib/site";

// ENTWURF, keine Rechtsberatung: Er beschreibt, was die App heute wirklich tut (Quelle: docs/RECHT.md,
// Abschnitt "Angaben für den Datenschutz-Generator"). Vor echten Kundinnen mit dem Generator-Text
// abgleichen oder von jemandem mit Datenschutz-Erfahrung prüfen lassen.
// Der PostHog-Absatz erscheint nur, wenn die Messung wirklich aktiv ist (Token beim Bauen).
export function DatenschutzText() {
  return (
    <>
      <p>
        Stand: 13.12.2026. Dies ist ein Entwurf für ein Übungsprojekt und keine Rechtsberatung.
      </p>

      <h2>Worum es geht</h2>
      <p>
        Schnittpunkt ist ein Übungsprojekt aus einer Weiterbildung: eine Terminbuchung für Salons.
        Inhaberinnen legen ein Konto und ihren Salon an, Kundinnen buchen Termine ohne Konto. Diese
        Erklärung sagt, welche Daten dabei anfallen und wer sie verarbeitet.
      </p>

      <h2>Verantwortliche</h2>
      <p>
        Lena Stautmeister-Glowienka, Weizenweg 4, 33334 Gütersloh, E-Mail:
        Lena.Stautmeister-Glowienka@gmx.net
      </p>

      <h2>Besuch der Seite (Hosting bei Vercel)</h2>
      <p>
        Die Seite wird bei Vercel Inc. (USA) gehostet. Beim Aufruf speichert Vercel technisch
        notwendige Server-Daten, zum Beispiel die IP-Adresse, Datum und Uhrzeit, die aufgerufene
        Seite und den Browser. Das ist nötig, damit die Seite ausgeliefert werden kann und sicher
        bleibt (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse). Mit Vercel ist ein
        Auftragsverarbeitungsvertrag vorgesehen, der Abschluss ist noch offen. Dabei können Daten
        in die USA übertragen werden.
      </p>

      <h2>Schriften</h2>
      <p>
        Die Schriften (Sora und Inter) liegen auf dem eigenen Server. Es werden keine Schriften
        von Google oder anderen Anbietern geladen.
      </p>

      <h2>Konto für Inhaberinnen</h2>
      <p>
        Die Anmeldung läuft ohne Passwort über einen Link, den wir per E-Mail schicken. Dafür
        speichern wir deine E-Mail-Adresse. Zu deinem Salon speichern wir Name, Adresse,
        Buchungskürzel, Leistungen (Name, Dauer, Preis) und Öffnungszeiten. Rechtsgrundlage ist die
        Durchführung des Vertrags über die Nutzung (Art. 6 Abs. 1 lit. b DSGVO).
      </p>

      <h2>Buchungen durch Kundinnen</h2>
      <p>
        Wenn du einen Termin buchst, speichern wir deinen Namen, deine E-Mail-Adresse oder
        Telefonnummer, die gebuchte Leistung und den Zeitpunkt. Du bekommst einen persönlichen Link,
        mit dem du deinen Termin ansehen und verschieben kannst. Wer den Link kennt, sieht den
        Termin, gib ihn deshalb nicht weiter. Die Daten sieht nur der Salon, bei dem du gebucht hast.
        Rechtsgrundlage ist die Durchführung des Termins (Art. 6 Abs. 1 lit. b DSGVO). Gesundheitsdaten
        erfassen wir nicht. Bitte trage keine ein.
      </p>
      <p>
        Buchungsdaten sollen nach spätestens 12 Monaten gelöscht werden. Die automatische Löschung
        ist noch nicht eingebaut, bis dahin löschen wir deine Daten auf Anfrage sofort.
      </p>

      <h2>Kündigung ohne Anmeldung</h2>
      <p>
        Wenn du über „Verträge hier kündigen“ kündigst, speichern wir deinen Namen, deine
        E-Mail-Adresse, die Angabe zum Salon und den Zeitpunkt der Anfrage. Wir schicken dir eine
        Bestätigung per E-Mail (über Resend, USA). Rechtsgrundlage ist der Vertrag und unsere
        gesetzliche Pflicht, die Kündigung zu bestätigen (Art. 6 Abs. 1 lit. b und c DSGVO).
      </p>

      <h2>Bezahlung des Abos (Stripe)</h2>
      <p>
        Das Salon-Abo wird über Stripe bezahlt. Deine Zahlungsdaten gibst du direkt bei Stripe ein,
        wir sehen und speichern sie nicht. Bei uns bleiben nur die Kunden- und Abo-Kennung von Stripe
        und der Status (aktiv oder gekündigt). Rechtsgrundlage ist der Vertrag (Art. 6 Abs. 1 lit. b
        DSGVO). Rechnungs- und Zahlungsdaten bewahren wir so lange auf, wie es das Steuer- und
        Handelsrecht verlangt (Art. 6 Abs. 1 lit. c DSGVO). Stripe kann Daten auch in die USA
        übertragen.
      </p>

      <h2>Dienstleister</h2>
      <ul>
        <li>
          <strong>Convex</strong> (Datenbank und Backend): speichert alle oben genannten Daten, in
          der EU (Irland).
        </li>
        <li>
          <strong>Resend</strong> (USA): verschickt die Anmelde-Mails und bekommt dafür die
          E-Mail-Adresse der Inhaberin. Der Auftragsverarbeitungsvertrag ist noch offen.
        </li>
        <li>
          <strong>Stripe</strong>: Bezahlung, siehe oben.
        </li>
        <li>
          <strong>Vercel</strong> (USA): Hosting, siehe oben.
        </li>
        <li>
          <strong>UptimeRobot</strong> (Slowakei): ruft die öffentliche Adresse der Seite regelmäßig
          auf und warnt bei Ausfall. Es werden keine Daten von Nutzerinnen übertragen.
        </li>
      </ul>

      <h2>Cookies und Speicher im Browser</h2>
      <p>
        Die öffentlichen Seiten, auch die Buchungsseite, setzen keine Cookies und speichern nichts im
        Browser. Nur bei der Anmeldung von Inhaberinnen wird technisch Notwendiges gespeichert: ein
        kurzlebiger Zugangsschlüssel im lokalen Speicher des Browsers, während der Anmeldung ein
        einmaliges Geheimnis (damit der Link nur in dem Browser funktioniert, der ihn angefordert
        hat) und ein Cookie für die Sitzung. Dafür brauchen wir keine Einwilligung (§ 25 Abs. 2
        TDDDG). Beim Abmelden wird der Zugangsschlüssel entfernt.
      </p>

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
        <li>Übertragung deiner Daten,</li>
        <li>Beschwerde bei einer Datenschutz-Aufsichtsbehörde.</li>
      </ul>
      <p>
        Einsicht und Löschung gibt es derzeit auf Anfrage per E-Mail an die Adresse oben. Für
        Gütersloh ist die Landesbeauftragte für Datenschutz und Informationsfreiheit
        Nordrhein-Westfalen zuständig.
      </p>
    </>
  );
}
