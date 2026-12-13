// ENTWURF, keine Rechtsberatung. Gilt für das Salon-Abo (19 € im Monat, docs/PREIS.md).
// Vor echten Kundinnen von jemandem mit Erfahrung prüfen lassen (docs/RECHT.md, docs/TASKS.md).
// Die Widerrufsbelehrung und das Muster-Formular folgen dem gesetzlichen Muster (Anlage 1 und 2 zu Art. 246a EGBGB);
// beim Prüfen mit dem aktuellen amtlichen Wortlaut abgleichen.
import Link from "next/link";

export function AgbText() {
  return (
    <>
      <p>
        Stand: 13.12.2026. Dies ist ein Entwurf für ein Übungsprojekt und keine Rechtsberatung.
      </p>

      <h2>1. Wer wir sind, was gilt</h2>
      <p>
        Anbieterin ist Lena Stautmeister-Glowienka, Weizenweg 4, 33334 Gütersloh, E-Mail:
        Lena.Stautmeister-Glowienka@gmx.net. Diese Bedingungen gelten für das Salon-Abo von
        Schnittpunkt, einer Terminbuchung für Salons.
      </p>

      <h2>2. Leistung</h2>
      <p>
        Mit dem Abo kannst du einen Salon anlegen, Leistungen und Öffnungszeiten pflegen, Kundinnen
        über einen eigenen Buchungslink Termine buchen lassen und deinen Tageskalender ansehen.
        Schnittpunkt ist ein Übungsprojekt und noch in Entwicklung. Wir bemühen uns um einen
        stabilen Betrieb, können aber keine ständige Erreichbarkeit zusagen.
      </p>

      <h2>3. Vertragsschluss</h2>
      <p>
        Du schließt den Vertrag, indem du auf der Seite „App“ den Knopf „Zahlungspflichtig
        bestellen“ drückst und die Zahlung bei Stripe abschließt. Vorher musst du diesen
        Bedingungen und dem Beginn der Leistung zustimmen. Wir halten die Zustimmung mit
        Zeitpunkt fest.
      </p>

      <h2>4. Preis und Zahlung</h2>
      <p>
        Das Abo kostet 19 € im Monat pro Salon, alle Mitarbeitenden inklusive. Der Preis ist ein
        Endpreis. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet und nicht ausgewiesen. Die Zahlung läuft über Stripe und wird jeden Monat im Voraus fällig.
      </p>

      <h2>5. Laufzeit und Kündigung</h2>
      <p>
        Das Abo läuft monatlich und verlängert sich jeden Monat, bis du kündigst. Du kannst jederzeit
        zum Ende des bezahlten Monats kündigen: in der App mit dem Knopf „Abo kündigen“, ohne
        Anmeldung über „Verträge hier kündigen“ (Link unten auf jeder Seite) oder per E-Mail an die
        Adresse oben. Nach der Kündigung kannst du Schnittpunkt bis zum Ende des
        bezahlten Monats weiter nutzen. Das Recht zur Kündigung aus wichtigem Grund bleibt
        unberührt.
      </p>

      <h2>6. Deine Pflichten</h2>
      <p>
        Du bist für die Daten deiner Kundinnen in deinem Salon verantwortlich und nutzt sie nur für
        die Terminvergabe. Gib keine Gesundheitsdaten ein. Schütze deinen Zugang: Wer den
        Anmelde-Link in deinem Postfach öffnet, hat Zugriff auf dein Konto.
      </p>

      <h2>7. Haftung</h2>
      <p>
        Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben,
        Körper und Gesundheit und nach dem Produkthaftungsgesetz. Bei leichter Fahrlässigkeit haften
        wir nur für die Verletzung wesentlicher Vertragspflichten und nur für den typischen,
        vorhersehbaren Schaden. Das gilt nicht gegenüber Verbrauchern, soweit das Gesetz mehr
        verlangt.
      </p>

      <h2>8. Datenschutz</h2>
      <p>
        Wie wir mit Daten umgehen, steht in der <Link href="/datenschutz">Datenschutzerklärung</Link>.
      </p>

      <h2>9. Streitbeilegung</h2>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an einem Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>10. Schlussbestimmungen</h2>
      <p>
        Es gilt deutsches Recht. Zwingende Verbraucherschutzvorschriften deines Wohnsitzlandes
        bleiben unberührt. Ist eine Bestimmung unwirksam, bleibt der Rest wirksam.
      </p>

      <h2 id="widerruf">Widerrufsbelehrung</h2>
      <p>
        <strong>Widerrufsrecht für Verbraucher:</strong> Du hast das Recht, binnen vierzehn Tagen
        ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn
        Tage ab dem Tag des Vertragsschlusses.
      </p>
      <p>
        Um dein Widerrufsrecht auszuüben, musst du uns (Lena Stautmeister-Glowienka, Weizenweg 4,
        33334 Gütersloh, E-Mail: Lena.Stautmeister-Glowienka@gmx.net) mittels einer eindeutigen
        Erklärung (zum Beispiel ein mit der Post versandter Brief oder eine E-Mail) über deinen
        Entschluss, diesen Vertrag zu widerrufen, informieren. Du kannst dafür das untenstehende
        Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist. Zur Wahrung der
        Widerrufsfrist reicht es aus, dass du die Mitteilung über die Ausübung des Widerrufsrechts
        vor Ablauf der Widerrufsfrist absendest.
      </p>
      <p>
        <strong>Folgen des Widerrufs:</strong> Wenn du den Vertrag widerrufst, haben wir dir alle
        Zahlungen, die wir von dir erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen
        ab dem Tag zurückzuzahlen, an dem die Mitteilung über deinen Widerruf bei uns eingegangen
        ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das du bei der
        ursprünglichen Transaktion eingesetzt hast.
      </p>
      <p>
        Hast du verlangt, dass die Dienstleistung während der Widerrufsfrist beginnen soll, so hast
        du uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem
        du uns von der Ausübung des Widerrufsrechts unterrichtest, bereits erbrachten
        Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen
        entspricht.
      </p>
      <p>
        <strong>Vorzeitiges Erlöschen:</strong> Das Widerrufsrecht erlischt bei einem Vertrag über
        die Erbringung von Dienstleistungen, wenn wir die Dienstleistung vollständig erbracht haben
        und mit der Ausführung erst begonnen haben, nachdem du dazu deine ausdrückliche Zustimmung
        gegeben und gleichzeitig bestätigt hast, dass du dein Widerrufsrecht bei vollständiger
        Vertragserfüllung durch uns verlierst. Weil dieses Abo ein laufender Vertrag ist, wird die
        Leistung nicht auf einmal vollständig erbracht. Deshalb gilt für dich im Fall eines
        Widerrufs die Regelung zum Wertersatz oben.
      </p>

      <h2>Muster-Widerrufsformular</h2>
      <p>
        (Wenn du den Vertrag widerrufen willst, fülle dieses Formular aus und sende es zurück.)
      </p>
      <p>
        An Lena Stautmeister-Glowienka, Weizenweg 4, 33334 Gütersloh, E-Mail:
        Lena.Stautmeister-Glowienka@gmx.net:
      </p>
      <ul>
        <li>
          Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die
          Erbringung der folgenden Dienstleistung: Salon-Abo von Schnittpunkt
        </li>
        <li>Bestellt am (*) / erhalten am (*)</li>
        <li>Name des/der Verbraucher(s)</li>
        <li>Anschrift des/der Verbraucher(s)</li>
        <li>Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)</li>
        <li>Datum</li>
      </ul>
      <p>(*) Unzutreffendes streichen.</p>
    </>
  );
}
