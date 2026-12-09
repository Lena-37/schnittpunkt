# DESIGN · Salon-Buchung (App)

Stand: 09.12.2026 · Grundlage: `02-referenzen/landing/LANDING-REFERENZEN.md`. Jede Regel hat einen prüfbaren Wert. Die Landingpage darf davon in `DESIGN-LANDING.md` mutiger abweichen.

## Farben
| Rolle | Hell | Dunkel | Verwendung |
|---|---|---|---|
| Hintergrund | `#F3F4F7` | `#14151A` | Seitenfläche, kühles Silbergrau |
| Fläche | `#FFFFFF` | `#1D1F26` | Karten, Eingabefelder |
| Text | `#1A1B22` | `#ECEDF2` | Fließtext |
| Gedämpfter Text | `#5A5D6B` | `#A4A7B5` | Hinweise (mind. 4,5:1 Kontrast) |
| Akzent | `#D6338A` | `#F06BB0` | Buchungsknopf, aktive Auswahl |
| Akzent-Text | `#FFFFFF` | `#14151A` | Schrift auf dem Akzent |
| Zweit-Akzent | `#7A4FD6` | `#A98BEB` | Hervorhebungen, Links |
| Erfolg | `#2E7D5B` | `#5BC49A` | „Gebucht“ |
| Fehler | `#C62F3E` | `#F27A86` | Fehlermeldungen |

Regel: Der Akzent kommt nur auf **einen** Hauptknopf pro Bildschirm. Der Rest bleibt grau.

## Schrift
- **Überschriften:** Sora 700, selbst gehostet (`woff2`), Zeilenhöhe 1,1
- **Text:** Inter 400 und 600, selbst gehostet
- **Größen:** 14 / 16 / 20 / 32 px (nur diese vier)
- Fließtext mindestens 16 px, nie unter 14 px
- Keine Schrift von fremden Servern

## Knöpfe und Felder
- Mindesthöhe **48 px**, Eingabefelder 16 px Schrift (kein Zoomen auf dem Handy)
- Eckenradius Knöpfe **999 px** (Pille), Karten **16 px**, Felder **12 px**
- Hauptknopf: Akzentfarbe gefüllt. Zweitknopf: Fläche mit 1 px Rand.
- Sichtbarer Fokusring: 3 px, Zweit-Akzent, 2 px Abstand
- Abstände nur in Vielfachen von 4 px

## Logo
- Wortmarke „Schnittpunkt“ in Sora 700, Akzentpunkt (`#D6338A`) hinter dem Wort
- Mindesthöhe 24 px, Schutzabstand = Höhe des Punktes
- Kein Bildzeichen, die Wortmarke reicht für die Beispiel-App

## Handy zuerst
- Gestaltet für **360 px** Breite, nichts scrollt seitwärts
- Ab **768 px** zwei Spalten im Kalender, ab **1200 px** maximale Inhaltsbreite 1120 px
- Bedienelemente erreichbar mit dem Daumen (Hauptknopf unten)

## Bewegung
- Nur kurze Übergänge, **150 bis 250 ms**
- Bei „Bewegung reduzieren“ (`prefers-reduced-motion`) gibt es keine Übergänge außer Farbwechsel

## Zugänglichkeit
- Kontrast Text/Hintergrund mindestens **4,5:1**, große Schrift **3:1**
- Jedes Bild mit Alternativtext, jedes Feld mit Beschriftung
- Bedienbar nur mit der Tastatur
- Helles und dunkles Design gleichwertig
