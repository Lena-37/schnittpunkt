# PREIS · Was darf Schnittpunkt kosten?

Stand: 10.12.2026 · Entwurf. **Alle Zahlen sind Annahmen**, nicht mit echten Salons geprüft. Zahlen soll der Salon, nicht die Kundin.

## Was die Antworten ergeben haben
| Frage | Antwort | Art |
|---|---|---|
| Nutzen für den Salon | 1. Zeit (weniger Telefon), 2. weniger verlorene Termine | Lenas Wahl |
| Was nutzt der Salon heute? | WhatsApp/Instagram-Nachrichten und Buchungsportale (z. B. Treatwell, Fresha) | Lenas Wahl |
| Wert eines Termins | ca. 50 Euro | Annahme (Durchschnitt) |
| Verlorene Termine pro Monat | ca. 4 | Annahme |
| Zeit für Terminabsprachen pro Woche | ca. 3 Stunden (also ca. 13 Stunden im Monat) | Annahme |

## Was der Salon davon hat (grobe Rechnung)
- **Termine:** 4 verlorene Termine × 50 Euro = 200 Euro im Monat gehen verloren. Nehmen wir vorsichtig an, die App rettet die Hälfte: **ca. 100 Euro im Monat**.
- **Zeit:** Die App erspart vielleicht die Hälfte der 13 Stunden, also ca. 6 Stunden im Monat. Das ist Zeit zum Schneiden oder für Feierabend. Ich rechne sie nicht in Euro, sie ist ein Zusatznutzen.
- **Vergleich:** Buchungsportale kosten laut grober Schätzung 25 bis 60 Euro im Monat oder nehmen Provision pro Kundin. Genaue Preise sind nicht geprüft, bitte vor einer Veröffentlichung nachsehen.
- **Faustregel:** Ein Salon zahlt gern, wenn er nur einen Bruchteil von dem zahlt, was er gewinnt. Hier wären das etwa 10 bis 20 Euro bei ca. 100 Euro Nutzen.

## Modell A: ein fester Preis pro Salon (mein Favorit für Version 1)
**19 Euro im Monat pro Salon**, alle Mitarbeitenden inklusive, monatlich kündbar, erster Monat kostenlos.
- **Warum:** Er ist einfach zu verstehen („ein Preis, fertig“). Er liegt unter den Portalen und ohne Provision. Ein einziger geretteter Termin (ca. 50 Euro) bringt mehr als das Doppelte des Preises zurück.
- **Nachteil:** Ein Salon mit fünf Personen zahlt genauso viel wie eine Einzelfrisörin. Das ist für ihn günstig, für dich ist es weniger Einnahme.

## Modell B: Preis pro Mitarbeitende
**9 Euro im Monat pro Mitarbeitende** (1 Person: 9 Euro, 3 Personen: 27 Euro), monatlich kündbar, erster Monat kostenlos.
- **Warum:** Es ist fair. Die Einzelfrisörin, die allein im Salon steht, zahlt am wenigsten, und große Salons zahlen mehr, weil sie auch mehr Nutzen haben. Der Preis wächst mit dem Salon.
- **Nachteil:** Die Rechnung ist etwas schwerer zu erklären. Und in Version 1 gibt es nur eine Person pro Salon (F9 „Mehrere Mitarbeitende“ ist „später“), deshalb wäre Modell B anfangs wie ein Festpreis von 9 Euro.

## Entscheidung (Lena, 10.12.2026)
**Modell A gewählt: 19 Euro im Monat pro Salon.** Noch nicht mit echten Salons geprüft. Am 10.12.2026 bestätigt (Lena), auch für die Stripe-Testkasse in der Sandbox.

## Empfehlung
**Modell A, 19 Euro im Monat**, solange es keine mehreren Mitarbeitenden gibt. Wenn F9 gebaut ist, kann man auf Modell B umsteigen oder A um einen Aufpreis ergänzen.

## Nicht gewählt
- **Provision pro Buchung:** Sie widerspricht der Idee (IDEE.md: „Keine Provision pro Buchung“).

## Noch offen, bevor echtes Geld fließt
- **Hosting:** Schnittpunkt läuft bei Vercel im Hobby-Tarif, der nur für private, nicht kommerzielle Nutzung erlaubt ist, und der Vercel-AVV gilt dort nicht (siehe RECHT.md). Vor bezahlter Nutzung auf Pro wechseln (ca. 20 Dollar pro Nutzerin im Monat, Preis nicht nachgeprüft) oder anderen Host wählen. Diese Kosten gehören in die Preisrechnung.
- Preise der Portale selbst nachsehen und mit zwei bis drei echten Salons sprechen: Würden sie 19 Euro zahlen?
- ~~Steuer klären~~ Erledigt 13./14.12.2026: Lena ist Kleinunternehmerin, 19 € sind Endpreis, „gemäß § 19 UStG ohne Umsatzsteuer“.
- Wie bezahlt der Salon? Dafür braucht es später einen Zahlungsdienst. Das ist nicht gebaut und steht auch nicht in der SPEC.
- AGB und Kündigungsregeln aufsetzen (nach Vorlage oder Generator, nicht selbst erfinden).
