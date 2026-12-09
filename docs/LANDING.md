# LANDING · Schnittpunkt

Stand: 09.12.2026 · Entstanden im Interview (Prompt 2). Grundlage: `01-idee/IDEE.md`, `SPEC.md`, `FEATURES.md`, `LANDING-REFERENZEN.md`.

> **Ehrlichkeits-Regel:** Auf der Seite steht nur, was die App heute wirklich kann. Die App ist noch nicht gebaut. Jeder Satz unten gilt deshalb als **Ziel für Version 1**. Vor dem Veröffentlichen wird jeder Satz gegen `FEATURES.md` geprüft: Steht das Feature dort nicht auf „fertig“, fliegt der Satz raus. Keine erfundenen Zahlen, keine Kundenstimmen.

## Konzeptsatz
**Schnittpunkt nimmt dir das Telefon aus der Hand, damit du bei der Kundin bleibst, die gerade vor dir sitzt.**

## Versprechen (Überschrift im Hero)
**Dein Telefon darf klingeln, wenn du es willst. Kundinnen buchen selbst, du schneidest.**

## Für wen
Inhaberinnen von Ein-Personen-Salons, die alles selbst machen und beim Schneiden ständig unterbrochen werden. Der Satz dazu im Hero: *„Für Friseurinnen, die allein im Salon stehen.“*

## Der eine Knopf
**„Beispielsalon ausprobieren“** führt zu einer Demo-Buchung ohne Konto. Der Knopf kommt im Hero und am Ende der Seite vor, sonst nirgends. Sobald die Anmeldung läuft, wird er gegen „Meinen Salon anlegen“ getauscht.

## Gefühl
Ruhig und edel: kühles Silbergrau, Pink nur am Knopf, viel Luft, wenig Text. Details stehen in `DESIGN-LANDING.md`.

---

## Die fünf Abschnitte (je ein Satz)

| Nr. | Abschnitt | Der eine Satz | Stützt sich auf |
|---|---|---|---|
| 1 | **Hero** | Dein Telefon darf klingeln, wenn du es willst: Kundinnen buchen selbst, du schneidest. | F4, F5 |
| 2 | **Das Problem** | Das Telefon klingelt mitten im Haarschnitt, und Termine landen auf Zetteln, in WhatsApp und im Kopf. | IDEE.md |
| 3 | **So geht’s** | Leistungen eintragen, Link teilen, Buchungen erscheinen sofort. | F2, F4, F6 |
| 4 | **Beispielsalon** | Buch selbst einen Termin, genau so, wie deine Kundinnen es tun würden. | F5, F7 |
| 5 | **Ehrlich gesagt** | Schnittpunkt nimmt keine Provision, kein Geld für dich an und ist keine Kasse: bezahlt wird im Salon. | IDEE.md („bewusst nicht“) |

### Die drei Schritte in Abschnitt 3
1. **Leistungen eintragen:** Name, Dauer und Preis, zum Beispiel Damenschnitt, 45 Minuten.
2. **Link teilen:** Dein eigener Buchungslink für Instagram, WhatsApp oder den Spiegel im Salon.
3. **Buchungen erscheinen sofort:** Jede neue Buchung steht direkt in deinem Tageskalender.

## Was bewusst NICHT auf die Seite kommt
- Keine Zahlen wie „X Salons nutzen uns“, keine Bewertungen, keine Kundenstimmen.
- Kein Preis, solange es keinen gibt.
- Keine Versprechen zu Online-Bezahlung, Erinnerungen am Vortag oder mehreren Mitarbeitenden (F9, F10 sind „später“).
- Kein Satz wie „mehr Kundinnen“: Die App nimmt Buchungen entgegen, sie bringt keine.

---

## Hero-Wahl (Prompt 4, entschieden am 09.12.2026)
**Gewählt: Richtung A, ruhig und edel.** Vergleich: `03-design/landing-hero.html` (Artefakt „Schnittpunkt Hero“).

**Grund:**
- Passt zum gewählten Gefühl „ruhig und edel“ und trägt das Versprechen „Ruhe“ am deutlichsten.
- Folgt `DESIGN-LANDING.md` ohne Ausnahme: Überschrift 40 bis 88 px, Riffelglas nur im Hero, Hintergrund still. B hätte die Größe über 88 px geschoben, C hätte eine zweite Bewegung gebracht.
- Das Pink bleibt allein beim Knopf, der Knopf fällt dadurch am stärksten auf.

**Aufbau des Hero (Handy, 760 px hoch):**
1. Logo „Schnittpunkt.“
2. Für wen: „Für Friseurinnen, die allein im Salon stehen.“
3. Überschrift (erster Satz des Versprechens): „Dein Telefon darf klingeln, wenn du es willst.“
4. Zeile darunter (zweiter Satz): „Kundinnen buchen selbst, du schneidest.“
5. Knopf: „Beispielsalon ausprobieren“
6. Platz für ein echtes Bild der App (angeschnitten am unteren Rand)

*Warum der Satz geteilt ist:* Beide Sätze zusammen ergaben als Überschrift auf dem Handy acht Zeilen und einen Hero von fast 1000 px. Geteilt passt der Hero in einen Bildschirm.

## Text-Prüfung (Prompt 10, 09.12.2026)
Maßstab: `FEATURES.md` (alle Features „geplant“, also darf die Seite nichts als fertig versprechen). Zahlen und Kundenstimmen: keine auf der Seite.

| Stelle | Vorher | Nachher | Grund |
|---|---|---|---|
| Hero-Knopf | Beispielsalon ausprobieren | So geht’s ansehen (Ziel `#so-gehts`) | Der Beispielsalon (F5) existiert noch nicht. |
| Hero, unter dem Knopf | – | Noch in Arbeit: ein Übungsprojekt, buchen kann man noch nicht. | Versprechen „Kundinnen buchen selbst“ ist noch nicht gedeckt. |
| So geht’s, unter dem Satz | – | Noch in Arbeit: So soll es werden, gebaut ist es noch nicht. | Gleicher Grund. |
| Schritt 3, Titel | Buchungen erscheinen sofort | Sofort im Kalender | kürzer, gleiche Aussage |
| Seitentitel | Schnittpunkt: Kundinnen buchen selbst, du schneidest | Schnittpunkt: Buchungen für kleine Salons | Versprechen im Tab-Titel noch nicht gedeckt. |
| Beschreibung (Suchmaschinen) | …Buchungen erscheinen sofort im Kalender. | Schnittpunkt ist ein Übungsprojekt … In Arbeit. | Gleicher Grund. |

Unverändert: Hero-Überschrift (ohne „wenn du es willst“ geht der Kern verloren).

**Rückbau:** Sobald F4 bis F6 laufen, kommt der Knopf „Beispielsalon ausprobieren“ (Ziel `/beispielsalon`) zurück, beide „Noch in Arbeit“-Hinweise und die Beschreibung werden wieder angepasst. Die Stelle im Code ist in `hero.tsx` kommentiert.

## Bausteine (Prompt 6, eingebaut am 09.12.2026)
| Name | Link zur Doku | Lizenz | Wo im Projekt |
|---|---|---|---|
| **Button** aus shadcn/ui | https://ui.shadcn.com/docs/components/button | MIT (Copyright 2023 shadcn) | `components/ui/button.tsx`, Hilfsfunktion `lib/utils.ts` |

**Warum dieser Baustein:** Du hattest keinen eingetragen, ich habe ihn gewählt. Der Knopf kommt auf der Seite mehrfach vor (Hero, Beispielsalon, später Buchung), und er zeigt am schnellsten, ob ein Baustein zu unserem Design passt.

**Installiert mit:** `npx shadcn@latest add button` (dafür habe ich vorher `components.json` angelegt).

**Code vorher gelesen:** Er lädt nichts von fremden Servern. Keine Adressen, keine Schriften, keine Skripte, nur Stil-Klassen. Beim Test auf der Seite: null externe Anfragen.

**Neue Pakete (alle Teil des Bausteins):** `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`.

**Angepasst an DESIGN-LANDING.md:** 48 px hoch, ganz rund, Pink nur beim Hauptknopf (Variante `default`), Zweitknopf als Umriss (`secondary`), Fokusring aus `globals.css`. Die Standard-Farben und -Größen von shadcn sind entfernt.
