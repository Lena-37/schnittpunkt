---
feature: F8 Termin verschieben (Teil von „Buchung absagen oder verschieben“)
status: gebaut (Verschieben und Absagen, absagen seit 13.12.2026 lokal)
stand: 10.12.2026
---

# Termin verschieben

Auslöser: Feedback aus der Demo: „Verschieben soll ohne Anruf gehen.“

## Entscheidungen (Lena, 10.12.2026)
1. **Wer:** die Kundin selbst, über den persönlichen Link aus der Bestätigungs-Mail. Kein Konto nötig.
2. **Frist:** bis 24 Stunden vor dem Termin, fest im Code. Danach nur per Anruf.
3. **Inhaberin:** sieht es nur im Kalender (Markierung „verschoben“), keine Mail an sie.
4. **Wie oft:** so oft die Kundin will, solange die Frist nicht abgelaufen ist.
5. **Was ändern:** Zeit **und** Leistung. Es werden nur freie Zeiten angeboten, in die die neue Dauer passt.

## Fertig, wenn
1. Die Kundin öffnet den Link aus der Bestätigungs-Mail und sieht ihren Termin mit Leistung, Datum und Uhrzeit, aber keine Daten anderer Kundinnen.
2. Mehr als 24 Stunden vor dem Termin kann sie „Verschieben“ wählen. Weniger als 24 Stunden vorher steht dort stattdessen ein Hinweis, dass sie anrufen soll, und es gibt keinen Verschieben-Knopf.
3. Sie kann eine andere Leistung wählen und sieht danach nur freie Zeiten, in die die Dauer dieser Leistung passt.
4. Nach dem Bestätigen steht der Termin in der neuen Zeit, die alte Zeit ist wieder frei und kann von jemand anderem gebucht werden.
5. Die Inhaberin sieht den Termin im Kalender in der neuen Zeit mit der Markierung „verschoben“.
6. Zwei Kundinnen, die gleichzeitig dieselbe freie Zeit wählen: nur eine bekommt sie, die andere sieht „Diese Zeit ist leider schon vergeben“.
7. Ein falscher, erfundener oder abgesagter Link zeigt nur „Link ungültig“ und verrät nichts über andere Buchungen.
8. Die Kundin kann denselben Termin mehrmals verschieben, solange die 24-Stunden-Frist nicht abgelaufen ist.
9. Das Verschieben funktioniert am Handy (360 px) ohne seitliches Scrollen, mit Knöpfen von mindestens 48 px.

## Sicherheit (aus docs/RECHTE.md)
- Der Zugriff läuft nur über den geheimen Link (`cancelToken`, nicht erratbar), nie über eine Buchungs-ID im Link.
- Antworten an die Kundin enthalten nur ihre eigene Buchung und die freien Zeiten, keine Namen oder Kontakte anderer.
- Die Frist, die Dauer und „frei oder belegt“ prüft das Backend, nie der Browser. Beim Speichern wird im selben Schritt noch einmal geprüft, ob die Zeit frei ist.
- Gleiche Fehlermeldung für „nicht gefunden“ und „abgelaufen“.

## Schritte (jeder im Browser prüfbar)
Voraussetzung: Es gibt noch keine Buchungen. Deshalb zuerst der kleinste Unterbau.
- **0a Leistungen (F2): ERLEDIGT lokal (10.12.2026).** Inhaberin trägt Leistungen ein, sieht sie als Liste, schaltet sie ein und aus.
- **0b Öffnungszeiten (F3): ERLEDIGT lokal (10.12.2026).** Pro Wochentag ein Zeitfenster oder geschlossen. Mittagspause und mehrere Fenster pro Tag gibt es noch nicht.
- **0c Buchungsseite und Buchen (F4, F5): ERLEDIGT lokal (10.12.2026).** Unter `/<kürzel>` wählt eine Kundin Leistung und freie Zeit, trägt Name und Kontakt ein und bucht. Danach sieht sie eine Bestätigung mit ihrem persönlichen Link.
- **0d Kalender (F6): ERLEDIGT lokal (10.12.2026).** Inhaberin sieht die Buchung in ihrem Tageskalender.
- **1 Link öffnen: ERLEDIGT lokal (10.12.2026).** Der persönliche Link zeigt den eigenen Termin. Falscher Link zeigt „Link ungültig“.
- **2 Frist: ERLEDIGT lokal (10.12.2026).** Innerhalb von 24 Stunden steht der Hinweis „Bitte ruf an“ statt des Knopfs.
- **3 Neue Zeit wählen: ERLEDIGT lokal (10.12.2026), ohne Speichern.** Leistung und freie Zeiten, die zur Dauer passen.
- **4 [ERLEDIGT lokal 10.12.2026] Verschieben speichern:** Der Termin wechselt, die alte Zeit wird frei, doppelte Buchung wird verhindert.
- **5 [ERLEDIGT lokal 10.12.2026] Kalender-Markierung:** Die Inhaberin sieht „verschoben“.
- **6 Prüfung und Sicherheits-Check:** alle „Fertig, wenn“-Sätze im Browser, zwei Testpersonen und Skill `convex-authz`.
- Der Mail-Versand der Bestätigung (F7) ist nicht Teil davon: Zum Prüfen zeigt die Bestätigungsseite den Link an. Echte Mails gehen erst, wenn eine eigene Absender-Domain bei Resend eingerichtet ist.

## Abschlussprüfung (10.12.2026, lokal, Dev-Projekt, Stripe-Sandbox unberührt)
Alle neun Sätze im Browser geprüft (Handy 360 px und Laptop), dazu Rechte-Tests mit zwei Testpersonen und der Skill convex-authz. Status: **gebaut, lokal, noch nicht live** (nichts gepusht).

| # | Satz | Ergebnis | Beleg |
|---|------|----------|-------|
| 1 | Link öffnen, eigener Termin, keine Daten anderer | erfüllt (Link von der Bestätigungsseite, nicht aus einer Mail, siehe unten) | Seite zeigt Leistung, Datum, Uhrzeit, Salon und den eigenen Namen. Der Text enthält nichts von „TEST Nahe“ oder anderen Buchungen. |
| 2 | Über 24 Std. verschieben, darunter nur Anruf-Hinweis | erfüllt | Termin am 14.12. 10:00: Formular mit „bis Sonntag, 13.12., 10:00 Uhr“. Termin heute 16:00: „Bitte ruf im Salon an …“, kein Formular, kein Knopf. |
| 3 | Andere Leistung, nur passende freie Zeiten | erfüllt | Bei „Färben“ (90 Min.) ist 16:30 die letzte Zeit, 16:45 wird nicht angeboten. |
| 4 | Neue Zeit gespeichert, alte Zeit wieder frei und buchbar | erfüllt | Termin steht als Färben, Dienstag 13:00. Die alte Zeit (Montag 10:00) wurde wieder angeboten, eine andere Person hat sie gebucht, ein zweiter Versuch auf dieselbe Zeit wurde abgelehnt. |
| 5 | Inhaberin sieht neue Zeit mit Markierung „verschoben“ | erfüllt | Kalender Mittwoch 15:00: „verschoben“ mit Zeitpunkt. Montag zeigt an der alten Zeit nur die andere Person. |
| 6 | Gleichzeitig dieselbe Zeit: nur eine bekommt sie, die andere sieht „schon vergeben“ | erfüllt | Backend: 2 gleichzeitige Aufrufe, genau einer gewinnt, am Ende liegt nur eine Buchung dort. Browser: Wird die gewählte Zeit von jemand anderem gebucht, steht dort „Diese Zeit ist leider schon vergeben. Bitte wähle eine andere.“ und der Bestätigen-Knopf verschwindet. |
| 7 | Falscher, erfundener oder abgesagter Link: nur „Link ungültig“ | erfüllt | Erfundener 64-stelliger Link und „abc“: beide „Link ungültig“. Abgesagter Link ist im Backend getestet (gleiche Antwort), im Browser nicht, weil die Inhaberin noch nicht absagen kann. |
| 8 | Mehrmals verschieben bis zur Frist | erfüllt | Derselbe Termin wurde zweimal verschoben, die Frist wanderte jeweils mit. |
| 9 | Handy 360 px ohne seitliches Scrollen, Knöpfe mindestens 48 px | erfüllt | Gemessen: kein seitliches Scrollen, kleinstes Element im Formular 48 px hoch, Bestätigen-Knopf 48 px. |

**Bewusste Abweichung bei Satz 1:** Es geht keine Bestätigungs-Mail raus (F7 nicht gebaut). Die Kundin bekommt den persönlichen Link auf der Bestätigungsseite und muss ihn selbst speichern. Echte Mails gehen erst mit einer eigenen Absender-Domain bei Resend.

**Bei der Prüfung gefunden und behoben:** Wenn jemand eine Zeit wegschnappte, solange die Kundin noch überlegte, verschwand ihre Auswahl ohne Hinweis. Jetzt steht dort die Meldung aus Satz 6. Der Text lautet jetzt genau wie in der Notiz „schon vergeben“.

**Offen:** keine Benachrichtigung der Inhaberin (so entschieden), keine Mail an die Kundin, Absagen durch die Kundin oder Inhaberin gibt es noch nicht (F8 Teil „absagen“).
## Absagen (13.12.2026, lokal gebaut, Entscheidungen von Claude, bitte bestätigen)
- **Kundin:** „Termin absagen“ mit Rückfrage auf der Termin-Seite, dieselbe 24-Stunden-Frist wie beim Verschieben (danach nur per Anruf). Backend: `termin.absagen`, Status wird `abgesagt`, die Zeit ist sofort wieder frei, der Link gilt danach nicht mehr.
- **Inhaberin und aktive Mitarbeitende:** Knopf „Termin absagen“ mit Rückfrage im Kalender, jederzeit. Backend: `kalender.absagen` prüft mit `requireSalonMember`, dass die Buchung zu ihrem Salon gehört (fremde und unbekannte IDs: „Kein Zugriff“).
- **Keine Mails:** weder an die Kundin noch an die Inhaberin (kommt mit F7 und eigener Resend-Domain). Der Kalender sagt der Inhaberin, dass sie die Kundin selbst informieren muss.

## Mails an die Kundin (14.12.2026, gebaut, standardmäßig AUS)
Lena hat keine eigene Domain (Entscheidung 14.12.2026: „erst mal nicht“). Deshalb fertig gebaut, aber hinter einem Schalter.
- `convex/lib/kundenMail.ts` schickt Mails bei **gebucht** (F7), **verschoben**, **von der Kundin abgesagt** und **vom Salon abgesagt** (nur für Termine, die noch nicht vorbei sind). Inhalt: Leistung, Tag und Uhrzeit, Salon mit Adresse und Telefon, bei gebucht/verschoben der persönliche Link (`SITE_URL/termin/<schlüssel>`).
- Nur wenn die Kundin eine **E-Mail-Adresse** angegeben hat (bei Telefonnummer keine Mail) und `KUNDEN_MAILS` = `an` in den Convex-Einstellungen steht. Ohne den Schalter passiert nichts.
- Der Versand geht über die Warteschlange der Resend-Komponente: scheitert er, bleibt die Buchung trotzdem gespeichert.
- Keine Mail an die Inhaberin (so entschieden am 10.12.2026).
- Geprüft: tsc, eslint, Datenschutz-Wächter. **Nicht geprüft:** eine echte Mail (geht erst mit eigener Domain).

**Einschalten, wenn eine Domain da ist** (Reihenfolge):
1. Domain bei Resend einrichten, `SENDER_EMAIL` in Convex (Dev und Prod) auf die neue Adresse setzen.
2. Datenschutzerklärung ergänzen: Resend bekommt auch die E-Mail-Adresse der Kundin (Bestätigungs-Mails).
3. Hinweis im Kalender anpassen („Die Kundin bekommt keine Mail …“ stimmt dann nur noch bei Telefonnummer).
4. `npx convex env set KUNDEN_MAILS an` (erst Dev testen, dann `--prod`).
- Geprüft: tsc, eslint, Build, Negativtests im Dev-Backend (falscher Schlüssel, ungültige ID). Nicht geprüft: kompletter Ablauf mit echter Buchung im Browser.
