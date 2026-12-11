# SICHERHEIT · Stand der App

Stand: 10.12.2026 · Schnittpunkt ist heute nur eine Landingpage mit Impressum und Datenschutz: **kein Login, kein Convex, keine Kundendaten.** Der Convex-Sicherheits-Check (Prompt 21) kann deshalb erst laufen, wenn es Convex gibt. Diese Liste enthält nur, was heute wirklich prüfbar war.

## Geprüft und in Ordnung
- Paket-Audit (`npm audit`): 0 Lücken.
- Im Git liegt nichts Geheimes (21 Stände geprüft, nur `.env.local`, die ist ignoriert).
- Keine Cookies, kein Browser-Speicher, keine fremden Server im Browser (siehe RECHT.md).
- HTTPS ist erzwungen (`Strict-Transport-Security` von Vercel).

## Funde, nach Wichtigkeit
| Nr. | Fund | Status |
|---|---|---|
| 1 | Die Live-Seite schickte keine Sicherheits-Header (kein Schutz gegen Einbetten in fremde Seiten, kein `nosniff`, keine Referrer- und Berechtigungs-Regel) | **Behoben** am 10.12.2026 in `next.config.ts` (lokal getestet, noch nicht live) |
| 2 | Keine Content-Security-Policy (CSP) | offen, siehe TASKS.md |
| 3 | Vercel läuft im Hobby-Tarif: der Vercel-AVV gilt dort nicht, und Hobby ist nur für nicht kommerzielle Nutzung erlaubt | offen, siehe TASKS.md |
| 4 | Convex-Sicherheits-Check (Prompt 21) | **Gemacht am 10.12.2026** für die ersten Funktionen (`salons:create`, `salons:mine`): Suchmuster (a) Identität aus Argument, (b) Besitzprüfung, (c) sensible Daten in öffentlichen Antworten, (d) Eltern-ID beim Schreiben: 0 Treffer. Die Funktionen nehmen keine ID als Argument, die Besitzerin kommt immer aus der Anmeldung |
| 6 | **Wichtigster Fund (Prompt 22):** Der Anmelde-Schlüssel von Convex Auth identifiziert eine **Sitzung**, nicht eine Person. Der Besitz-Vergleich über `identity.tokenIdentifier` hätte (1) den Salon nach jeder neuen Anmeldung „verloren“ und (2) einen abgemeldeten Schlüssel bis zum Ablauf akzeptiert | **Behoben** am 10.12.2026: Besitz wird über die Benutzer-ID verglichen (`getAuthUserId`, `convex/lib/auth.ts`), Schema umgestellt auf `ownerId` und `userId`. Nach dem Abmelden liefert der alte Schlüssel nichts mehr (getestet) |
| 5 | Impressum und Datenschutz sind noch Entwürfe, nicht aus einem Generator | offen, siehe TASKS.md |

## Test zu Fund 6 (10.12.2026, Dev-Projekt in Irland, ohne E-Mail)
Zwei Testpersonen mit **echten Sitzungen** (Convex-Auth-Komponente), 15 Fälle, alle bestanden:
- Abgemeldet: Salon anlegen scheitert („Nicht angemeldet“), „mein Salon“ liefert nichts.
- Person A legt ihren Salon an und sieht ihn, ohne Besitzerkennung in der Antwort.
- Person B sieht den Salon von A nicht, kann das Kürzel von A nicht nehmen und legt ihren eigenen an.
- Ein zweiter Salon für A und reservierte oder ungültige Kürzel (`app`, `A!`) werden abgelehnt.
- **A meldet sich ab (Sitzung beendet): Der alte Schlüssel von A liefert danach nichts mehr und kann nichts mehr anlegen.** B bleibt angemeldet und sieht weiter nur ihren Salon.
- Nicht getestet: die Oberfläche (`/app` mit dem Formular) mit einer echten Anmeldung im Browser, und eine zweite Anmeldung derselben Person nach dem Abmelden.
- Das Test-Skript liegt nur im Arbeitsordner, die Test-Funktionen wurden nach dem Test gelöscht und alle Testdaten entfernt.

## Test zu Fund 1 (10.12.2026, lokal)
- Alle drei Seiten (`/`, `/impressum`, `/datenschutz`) antworten mit 200 und den vier neuen Headern.
- Seite normal im Browser aufgerufen: lädt wie vorher.
- Seite in einen `iframe` eingebettet: blockiert (leere Fläche).
- Ein Test „abgemeldet / angemeldet mit der richtigen Rolle“ war nicht möglich, weil es noch keine Anmeldung gibt.

## Test der Testkasse (10.12.2026, Dev-Projekt, ohne Stripe-Konto)
Selbst signierte Ereignisse gegen den Webhook, 16 Fälle, alle bestanden:
- Ohne Signatur, mit falscher Signatur, mit alter Nachricht (Wiederholungsangriff) und mit nachträglich verändertem Inhalt: Antwort 400, nichts wird freigeschaltet.
- Gültig, aber nicht bezahlt: nicht freigeschaltet. Gültig und bezahlt: nur der richtige Salon wird aktiv, ein anderer Salon bleibt ohne Abo.
- Dasselbe Ereignis zweimal: wird ignoriert. Zahlung fehlgeschlagen oder Abo gekündigt: beendet. Rechnung bezahlt: wieder aktiv. Unbekannter Kunde oder ungültige Salon-ID: nichts passiert, kein Absturz.
- Checkout abgemeldet: scheitert. Angemeldet ohne Stripe-Schlüssel: sauberer Fehler „NICHT_EINGERICHTET“.
- Skill-Scan: 0 Treffer. Öffentlich sind nur `abo:startCheckout`, `salons:create` und `salons:mine`, keine nimmt eine ID als Argument, das Abo setzt nur eine interne Funktion.
- **Danach getestet (10.12.2026, Stripe-Sandbox, lokal):** Testkauf mit Testkarte über die App. Die Anzeige wechselte auf „Dein Salon-Abo ist aktiv“, in der Datenbank steht `aboStatus = aktiv`, und beide Ereignisse (`checkout.session.completed`, `invoice.paid`) kamen mit **echter Stripe-Signatur** an und wurden akzeptiert.
- **Noch nicht getestet:** Abo kündigen und fehlgeschlagene Zahlung mit echten Stripe-Ereignissen, die Live-URL (Production), Handy-Ansicht.

## Abschlusstest (10.12.2026, Dev-Projekt, Stripe-Sandbox): 20 von 20 bestanden
- Rechte: Abgemeldet liefert „mine“ nichts, Anlegen, Checkout und Kündigen scheitern. Person B sieht nur den eigenen Salon und kein Abo von A. **Schwäche des Tests:** Fall „Kürzel von A“ wurde wegen „B hat schon einen Salon“ abgelehnt, nicht wegen des Kürzels. Das Kürzel-Verhalten ist aber im früheren Test (15 Fälle, oben) geprüft.
- Webhook: ohne, mit falscher, mit alter und mit veränderter Signatur 400. Nicht bezahlt schaltet nichts frei, bezahlt nur den richtigen Salon. Doppeltes Ereignis wird ignoriert. Zahlung fehlgeschlagen, Rechnung bezahlt, Abo beendet und unbekannter Kunde verhalten sich richtig.
- Kündigen: ohne Abo und abgemeldet abgelehnt. Mit erfundener Abo-Nummer lehnt Stripe ab (404), und die Kündigung wird **nicht** gemerkt.
- Checkout: abgemeldet scheitert, angemeldet liefert Stripe die Adresse der Kasse.
- Der Test hat das echte Webhook-Geheimnis gesichert und wiederhergestellt, nur „TESTLAUF“-Daten angelegt und gelöscht. Typ-Check, Build und Datenschutz-Wächter sind grün.
- **Nicht getestet:** die Live-URL (Production), der Handy-Test durch Lena, Rückerstattungen, Umsatzsteuer.

## Test zu F2 Leistungen (10.12.2026, Dev-Projekt, ohne Mail)
Zwei Testpersonen mit echten Sitzungen, 20 Fälle, alle bestanden:
- Abgemeldet: Liste leer, Anlegen und Ausschalten scheitern.
- Person A legt an und sieht ihre Leistung (ohne Salon- oder Besitzerkennung in der Antwort). Person B sieht sie nicht und kann sie nicht ausschalten (Meldung „Kein Zugriff“, dieselbe wie bei einer nicht mehr vorhandenen Leistung).
- Ungültige Eingaben werden im Backend abgelehnt: Name zu kurz, Dauer 7 oder 600 Minuten, negativer Preis, Bruchteil-Cent, doppelter Name, mehr als 50 Leistungen.
- Nach dem Abmelden liefert der alte Schlüssel nichts und kann nichts anlegen.
- Skill-Scan: Identität aus Argument 0 Treffer. Die einzige Funktion mit ID-Argument (`services:setActive`) prüft den Besitz über den Salon der Leistung.
- Im Browser geprüft: Leistung anlegen mit „40,50“, Fehlerhinweis bei 7 Minuten, Ein- und Ausschalten.
- Nicht getestet: Bearbeiten und Löschen einer Leistung (gibt es noch nicht), Live-URL.

## Test zu F3 Öffnungszeiten (10.12.2026, Dev-Projekt, ohne Mail)
Zwei Testpersonen mit echten Sitzungen, 23 Fälle, alle bestanden:
- Abgemeldet: Liste leer, Speichern scheitert.
- Person A speichert und sieht ihre Zeiten (ohne Salon- oder Besitzerkennung). Person B sieht sie nicht, speichert eigene Zeiten, und A bleibt unverändert. „Speichern“ ersetzt immer alle Zeiten des eigenen Salons in einer Transaktion, A kann auch alle Tage schließen.
- Ungültige Eingaben werden im Backend abgelehnt, ohne dass sich etwas ändert: Wochentag 7 oder -1, von nach oder gleich bis, bis nach 24 Uhr, negative oder nicht ganze Zeiten, nicht in 5-Minuten-Schritten, ein Tag doppelt, mehr als 7 Einträge.
- Nach dem Abmelden liefert der alte Schlüssel nichts und kann nichts speichern.
- Skill-Scan: Identität aus Argument 0 Treffer. Die Funktionen nehmen keine ID als Argument, der Salon kommt aus der Anmeldung.
- Im Browser geprüft: Vorschlag Mo bis Fr 9 bis 18 Uhr, Samstag 10 bis 14 Uhr geöffnet, gespeichert, nach dem Neuladen noch da.
- Nicht getestet: Zeitzone und Sommerzeit (die Zeiten sind Uhrzeiten ohne Datum, das kommt bei der Berechnung freier Zeiten), Handy-Test durch Lena.

## Test zu F4/F5 Buchungsseite (10.12.2026, Dev-Projekt, ohne Mail)
Die Seite `/<kürzel>` und die Funktionen in `convex/buchen.ts` sind öffentlich, ohne Anmeldung. Deshalb gelten hier andere Regeln als bei den Konto-Funktionen. 36 Fälle gegen zwei Test-Salons, alle bestanden:
- Antworten enthalten nur Öffentliches: Salonname, Adresse, aktive Leistungen mit Dauer und Preis, freie Zeiten. Keine Besitzerin, keine Salon-Kennung, keine Kundendaten, keine Buchungen. Die Antwort auf „buchen“ enthält nur den persönlichen Schlüssel, die Zeiten, den Leistungsnamen und den Salonnamen.
- Eine Leistung muss zum Salon des Kürzels gehören und eingeschaltet sein. Fremde, ausgeschaltete oder erfundene Leistungs-IDs liefern keine Zeiten und lassen sich nicht buchen, ohne Absturz. Die Argumente sind Texte, keine ID-Typen, deshalb wirft eine erfundene ID keinen Systemfehler.
- Freie Zeiten: nur innerhalb der Öffnungszeiten, 15-Minuten-Raster, die Dauer muss vor Schließung enden, frühestens in einer Stunde, höchstens 60 Tage im Voraus. Vergangenheit, geschlossene Tage, ungültige Daten (30. Februar, Text) liefern nichts.
- Doppelbuchung: Beim Buchen wird im selben Schritt noch einmal geprüft, ob die Zeit frei ist. Gleiche Zeit, Überlappung davor und danach werden abgelehnt, direkt davor und direkt danach geht. Buchungen anderer Salons zählen nicht.
- Eingaben: Name 2 bis 60 Zeichen, Kontakt muss wie E-Mail oder Telefonnummer aussehen. Pro Kontakt höchstens 3 kommende Termine (einfacher Spam-Schutz).
- Persönlicher Schlüssel: 64 Zeichen aus 32 Zufallsbytes, bei jeder Buchung verschieden.
- Im Browser (Laptop und Handy): Leistung, Tag, Uhrzeit, Angaben, Bestätigung. Danach fehlen die belegten Zeiten, am Handy kein seitliches Scrollen, ein erfundenes Kürzel zeigt „Salon nicht gefunden“. Die Test-Buchung ist wieder gelöscht.
- **Bekannte Lücken:** Es gibt keine Begrenzung pro Gerät oder Adresse, jemand kann mit wechselnden Kontakten viele Termine blockieren (die Inhaberin kann das erst mit dem Kalender sehen und entfernen). Zeitzonen: gerechnet wird in Berlin, die Sommerzeit-Umstellung ist im Test nicht ausdrücklich geprüft. Die Seite hinter dem persönlichen Link gibt es noch nicht.

## Test zu F6 Kalender (10.12.2026, Dev-Projekt, ohne Mail)
`convex/kalender.ts` zeigt Namen und Kontakte der Kundinnen, deshalb nur für die Besitzerin des Salons (Salon aus der Anmeldung, kein Argument). Zwei Testpersonen mit echten Sitzungen, 13 Fälle, alle bestanden:
- Abgemeldet: leere Liste. Nach dem Abmelden liefert der alte Schlüssel nichts.
- Person A sieht an einem Tag genau ihre Buchungen, nach Uhrzeit sortiert, auch die abgesagte (mit Status). Person B sieht am selben Tag nur ihre eigene und am Folgetag nichts von A.
- Tagesgrenze in Berliner Zeit: Eine Buchung um 23:30 gehört zum Tag, eine um 00:30 zum Folgetag, eine um 23:00 zum Vortag.
- Ungültiges Datum (30. Februar, Text): leere Liste. Die Antwort enthält weder Salon-, Mitarbeiter- noch Leistungs-ID noch den persönlichen Schlüssel der Kundin.
- Im Browser: Eine Kundin bucht auf `/test-salon-kasse`, die Inhaberin sieht die Buchung auf `/app` am richtigen Tag mit Uhrzeit, Leistung, Name und Kontakt. Die Test-Buchung ist wieder gelöscht.
- Nicht getestet: Handy-Ansicht des Kalenders, mehr als 200 Buchungen an einem Tag (wird abgeschnitten), Absagen oder Löschen durch die Inhaberin (gibt es noch nicht).

## Test zu F8 Schritt 1: persönlicher Link (10.12.2026, Dev-Projekt, ohne Mail)
`convex/termin.ts` (`ansehen`) ist öffentlich, ohne Anmeldung. Der geheime Schlüssel ist der einzige Zugang. 13 Fälle gegen Test-Salons, alle bestanden:
- Ein gültiger Schlüssel zeigt genau den eigenen Termin: Salon, Adresse, Leistung, Name, Zeiten. Nicht in der Antwort: Buchungs-ID, Salon-ID, Kontakt, der Schlüssel selbst, andere Buchungen, freie Zeiten.
- Gleiche Antwort (nichts) für erfundenen, falsch geformten (zu kurz, zu lang, Großbuchstaben, Einschleusungsversuch, leer), abgesagten und schon vorbeigegangenen Termin. Ein Termin, der gerade läuft, bleibt sichtbar.
- Falsch geformte Schlüssel werden gar nicht erst in der Datenbank gesucht (64 Zeichen aus 0-9 und a-f).
- Der Schlüssel besteht aus 32 Zufallsbytes (256 Bit), erraten ist nicht praktikabel. Es gibt trotzdem keine Begrenzung der Versuche pro Gerät.
- Die Seite sendet `referrer: no-referrer` und ist nicht für Suchmaschinen (der Schlüssel steht in der Adresse). Im Browser geprüft.
- „termin“ ist als Kürzel für Salons reserviert.
- Im Browser: Eine Kundin bucht, öffnet den Link aus der Bestätigung und sieht ihren Termin. Ein erfundener Link zeigt „Link ungültig“. Die Test-Buchung ist wieder gelöscht.
- **Bekannte Lücken:** Wer den Link hat, sieht Name und Termin (so gewollt, steht auf der Bestätigung). Link-Weitergabe über Chat-Programme oder Browser-Verlauf lässt sich nicht verhindern. Der Schlüssel ändert sich bei einer Verschiebung noch nicht (kommt mit Schritt 4 zu prüfen).

## Test zu F8 Schritt 2: 24-Stunden-Frist (10.12.2026, Dev-Projekt, ohne Mail)
Die Regel steht an einer Stelle (`kannVerschieben` in `convex/lib/termine.ts`) und wird im Backend entschieden. `termin:ansehen` meldet `verschiebbar` und `verschiebbarBis`. Die Seite zeigt nur das, was das Backend sagt. Beim Speichern in Schritt 4 muss dieselbe Funktion noch einmal prüfen, die Anzeige allein schützt nicht.
- 9 Fälle gegen Test-Termine, alle bestanden: in 3 Tagen, in 25 Stunden und in 24 Stunden plus 2 Minuten sind verschiebbar. In 24 Stunden minus 2 Minuten, in 23 Stunden, in 2 Stunden und ein Termin, der schon läuft, sind es nicht. `verschiebbarBis` liegt genau 24 Stunden vor dem Termin.
- Im Browser: Ein Termin heute um 16:00 zeigt „Bitte ruf im Salon an …“. Ein Termin am 15.12. um 14:00 zeigt „bis Montag, 14.12., 14:00 Uhr selbst verschieben“. Beide Test-Buchungen sind wieder gelöscht.
- **Bekannte Lücken:** Es gibt noch keine Telefonnummer des Salons, „Bitte ruf an“ nennt deshalb keine Nummer (die Adresse steht darüber). Das muss vor dem Live-Gang in die Salon-Daten und auf die Seite. Der Verschieben-Knopf selbst fehlt noch (Schritt 3), die Seite sagt das ehrlich.

## Test zu F8 Schritt 3: neue Leistung und Zeit wählen (10.12.2026, Dev-Projekt, ohne Mail)
Neu in `convex/termin.ts`: `freieZeiten` (öffentlich, nur mit gültigem Schlüssel) und `ansehen` liefert jetzt die Leistungen des Salons. Gemeinsam benutzt mit der Buchungsseite: `freieStarts` und `leistungDesSalons` in `convex/lib/termine.ts`. Es wird noch nichts gespeichert.
- 20 Fälle gegen Test-Salons, alle bestanden. Der eigene Termin blockiert die Kundin nicht (sie kann um 15 Minuten schieben), fremde Termine desselben Salons blockieren, Termine anderer Salons nicht. Abgesagte Termine blockieren nicht.
- Leere Liste für: Termin unter 24 Stunden, abgesagten Termin, erfundenen oder falsch geformten Schlüssel, Leistung eines anderen Salons, ausgeschaltete oder erfundene Leistung, geschlossenen Tag, ungültiges Datum, gestern.
- `ansehen` nennt nur eingeschaltete Leistungen des eigenen Salons und nur, solange verschoben werden darf. Weiterhin kein Kontakt, keine Salon-, Mitarbeiter- oder Besitzer-ID und kein Schlüssel in der Antwort.
- Im Browser (Laptop und Handy, kein seitliches Scrollen): Die Kundin sieht ihre Leistung vorgewählt als „bisher“, wählt Färben (90 Minuten), den Tag und eine Zeit. Die Zeiten passen zur Dauer (letzte Startzeit 16:30), 14:00 ist frei, obwohl dort der eigene Termin liegt. Der Bestätigen-Knopf ist ausgegraut, bis Schritt 4 gebaut ist. Die Buchungsseite läuft nach dem Umbau der gemeinsamen Funktionen weiter (im Browser gebucht).
- Aufräumen: Test-Buchung gelöscht, die Leistung Färben wieder ausgeschaltet.
- **Bekannte Lücken:** Eine neue Zeit darf auch innerhalb der nächsten 24 Stunden liegen (nur 1 Stunde Vorlauf), das ist nicht ausdrücklich entschieden. Beim Speichern in Schritt 4 muss die Frist des alten Termins und die Verfügbarkeit der neuen Zeit im Backend noch einmal geprüft werden.

## Test zu F8 Schritt 4: Verschieben speichern (10.12.2026, Dev-Projekt, ohne Mail)
Neu: `termin:verschieben` (öffentlich, nur mit Schlüssel, ohne Anmeldung) und das Feld `verschobenAm` an der Buchung. Alles wird im Backend in EINER Transaktion geprüft: Link gültig, Frist des ALTEN Termins (`kannVerschieben`), Leistung gehört zum Salon und ist eingeschaltet, neue Zeit ist wirklich frei (`freieStarts`, der eigene Termin zählt nicht). Der Schlüssel bleibt gleich, damit der gespeicherte Link der Kundin weiter geht.
- 29 Fälle gegen zwei Test-Salons, alle bestanden. Gespeichert wird Zeit, Ende, Leistung und `verschobenAm`, der Status bleibt. Der alte Platz ist sofort wieder frei, der neue belegt.
- Abgelehnt, mit jeweils unverändertem Termin: Zeit schon vergeben oder überlappend, Termin unter 24 Stunden vorher (FRIST_VORBEI), abgesagter, erfundener oder falsch geformter Schlüssel (alle gleiche Meldung LINK_UNGUELTIG), Leistung eines anderen Salons oder ausgeschaltet oder erfunden, Zeit nicht im Raster, geschlossener Tag, vor Öffnung, nach Schließung, Datum und Zeit passen nicht zusammen, Vergangenheit, mehr als 60 Tage voraus, Text statt Zahl, nichts geändert (UNVERAENDERT).
- Salons bleiben getrennt: Eine Verschiebung in Salon b berührt Salon a nicht, und dieselbe Uhrzeit in beiden Salons ist erlaubt.
- Wettlauf: Zwei Kundinnen verschieben gleichzeitig auf dieselbe Zeit. Genau eine gewinnt, die andere bekommt ZEIT_VERGEBEN, am Ende liegt nur eine Buchung dort (Convex führt die Prüfung und das Speichern als eine Transaktion aus).
- Im Browser: Gebucht, Link geöffnet, auf 15:30 verschoben. Die Seite meldet „Dein Termin ist verschoben“ und zeigt die neue Zeit, die Frist ist mitgewandert. Im Kalender der Inhaberin steht der Termin an der neuen Zeit, der alte Platz ist leer. Test-Buchung danach gelöscht, Test-Funktionen entfernt. Typ-Check, Build, Datenschutz-Wächter und Skill-Scan sind grün.
- **Bekannte Lücken:** Die Markierung „verschoben“ im Kalender fehlt noch (Schritt 5). Keine Mail an die Kundin oder die Inhaberin (F7 nicht gebaut). Keine Begrenzung der Versuche pro Gerät, der Schlüssel ist aber mit 256 Bit nicht zu erraten. Eine neue Zeit darf innerhalb der nächsten 24 Stunden liegen (nur 1 Stunde Vorlauf), das ist so entschieden.

## Test zu F8 Schritt 5: Markierung „verschoben“ im Kalender (10.12.2026, Dev-Projekt, ohne Mail)
Neu: `kalender:tag` liefert zusätzlich `verschobenAm` (nur der Zeitpunkt, kein Schlüssel, keine ID). Der Kalender zeigt für verschobene Termine die Markierung „verschoben“ und den Satz „Die Kundin hat den Termin am …, … Uhr selbst verschoben.“ Die Markierung steht als Text da, nicht nur als Farbe. Bei abgesagten Terminen wird sie ausgeblendet.
- 8 Fälle mit zwei Testpersonen mit echten Sitzungen bestanden: Die Inhaberin sieht ihre 3 Buchungen, der Zeitpunkt stimmt genau, normale Buchungen haben das Feld nicht, die Antwort enthält nur bekannte Felder. Person B (anderer Salon) und Abgemeldete sehen nichts. Die öffentliche Termin-Ansicht verrät weder Kontakt noch IDs.
- Im Browser (Laptop und Handy, kein seitliches Scrollen): Als Kundin gebucht und auf einen anderen Tag verschoben, im Kalender der Inhaberin steht die Markierung mit Zeitpunkt. Dabei ist mir ein fehlendes Leerzeichen im Satz aufgefallen und behoben.
- **Fehler im Test, nicht im Code:** Meine ersten Test-Sitzungen lagen an der falschen Stelle (in dieser Version leben Sitzungen in der Auth-Komponente). Dadurch haben „Person B sieht nichts“ und „abgemeldet“ zunächst nur leer bestanden, weil auch die Inhaberin nichts sah. Nach der Korrektur (Sitzung über die Komponente) sehen die Inhaberin 3 Buchungen und die anderen nichts. Beim fehlgeschlagenen Aufräumen blieben kurz zwei Test-Salons und zwei Test-Personen liegen. Sie sind gelöscht, übrig sind nur deine echte Benutzerin und dein Test-Salon.
- **Bekannte Lücke:** Die Inhaberin sieht die Verschiebung nur, wenn sie in den Kalender schaut. Es gibt keine Benachrichtigung (so entschieden).

## Abschlussprüfung F8 Termin verschieben (10.12.2026, Dev-Projekt, ohne Mail)
Alle neun „Fertig, wenn“-Sätze im Browser erfüllt, Einzelheiten und Belege in `docs/05-features/F8-termin-verschieben.md`. Sicherheits-Check mit dem Skill convex-authz: (a) Identität aus Argument 0 Treffer. (b) Die einzige Stelle mit `ctx.db.get(args.…)` (`services:setActive`) prüft vor dem Ändern den Besitz des Salons. (d) Die zwei Funktionen mit `v.id` in den Argumenten sind `services:setActive` (prüft den Besitz) und `abo:kuendigungMerken` (intern, von außen nicht erreichbar). Die öffentlichen Termin-Funktionen nehmen nur Zeichenketten und lösen sie selbst auf.
- Neu gefunden: Verschwand die gewählte Zeit, weil jemand sie wegbuchte, blieb das lautlos. Jetzt zeigt die Seite „Diese Zeit ist leider schon vergeben“.
- Aufgeräumt: 5 Test-Buchungen gelöscht, „Färben“ wieder ausgeschaltet, Test-Funktionen entfernt. Übrig sind nur deine echte Benutzerin und dein Test-Salon.
- **Gilt weiter:** Wer den persönlichen Link hat, kann den Termin sehen und verschieben. Keine Begrenzung der Versuche pro Gerät (der Schlüssel hat 256 Bit). Vor dem Live-Gang: Datenschutzerklärung um die Daten der Kundinnen ergänzen, Telefonnummer des Salons für den Hinweis „Bitte ruf an“.

## Live-Testkauf (11.12.2026, Production `greedy-llama-549`, Stripe-Sandbox)
- Anmeldung per Link auf `schnittpunkt-swart.vercel.app`, Salon „TEST Salon Live“ angelegt, Kauf mit Stripe-Testkarte (von Lena selbst eingegeben): bestanden.
- Der Webhook `schnittpunkt-live` hat `checkout.session.completed` und `invoice.paid` zugestellt, beide in `stripeEreignisse` verarbeitet; `aboStatus = aktiv`, Kunde und Abo-Kennung gespeichert, `kuendigtZumPeriodenende = false`.
- Gefunden und behoben vorab: Beim Kopieren von Dev nach Production per Pipe bekamen RESEND_API_KEY und STRIPE_API_KEY ein unsichtbares CR am Ende, Resend lehnte den Header ab (2 Mails `failed`). Jetzt per `--from-file` ohne Zeilenumbruch gesetzt und Byte für Byte mit Dev verglichen.
- Nicht getestet: Kündigen auf der Live-Seite, fehlgeschlagene Zahlung mit echtem Stripe-Ereignis, Handy.
