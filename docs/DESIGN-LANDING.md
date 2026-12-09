# DESIGN-LANDING · Schnittpunkt

Stand: 09.12.2026 · Baut auf `DESIGN.md` (App) und `LANDING.md` auf. Gefühl: **ruhig und edel**. Entschieden im Interview: Bewegung = sanftes Erscheinen (B), Abstand zur App = gleiche Farben, größere Bühne (B).

Jede Regel hat einen Wert, den man messen oder nachsehen kann. Die Spalte „Prüfen“ sagt, wie.

---

## Teil 1 · Bleibt wie in der App

Die Landingpage nutzt **dieselben Werte** wie `DESIGN.md`. Wer auf der Seite den Knopf sieht, erkennt ihn in der App wieder.

### Farben (unverändert)
| Rolle | Hell | Dunkel | Prüfen |
|---|---|---|---|
| Hintergrund | `#F3F4F7` | `#14151A` | Hex-Wert im CSS |
| Fläche | `#FFFFFF` | `#1D1F26` | Hex-Wert im CSS |
| Text | `#1A1B22` | `#ECEDF2` | Kontrast zum Hintergrund ≥ 4,5:1 |
| Gedämpfter Text | `#5A5D6B` | `#A4A7B5` | Kontrast ≥ 4,5:1 |
| Akzent (nur Knopf) | `#C72A7D` | `#F06BB0` | Weiße Schrift darauf ≥ 4,5:1 (hell: 5,2:1) |
| Zweit-Akzent | `#7A4FD6` | `#A98BEB` | Kontrast auf Fläche ≥ 4,5:1 |

- Es gibt **keine neue Farbe** auf der Landingpage.
- Der Akzent steht **nur am Knopf „Beispielsalon ausprobieren“** (Hero und Abschluss). Prüfen: Suche nach `#C72A7D` im CSS findet nur Knopf-Regeln.
- Helles und dunkles Design funktionieren beide (`prefers-color-scheme`).

### Schrift (unverändert)
- Überschriften **Sora 700**, Text **Inter 400/600**, beide selbst gehostet als `woff2`. Prüfen: Im Netzwerk-Tab des Browsers gibt es **keine** Anfrage an `fonts.googleapis.com` oder `fonts.gstatic.com`.
- Fließtext **16 px**, nie unter 14 px. Prüfen: Rechner-Schriftgröße im Inspektor.

### Logo (unverändert)
- Wortmarke „Schnittpunkt“ in Sora 700, Akzentpunkt `#C72A7D` dahinter, Mindesthöhe **24 px**, Schutzabstand = Höhe des Punktes.
- Das Logo steht oben links und ist ein Link zu `/`.

### Knopf-Stil (unverändert)
- Höhe mindestens **48 px**, Eckenradius **999 px**, Schrift Inter 600 / 16 px.
- Hauptknopf: Akzent gefüllt, weiße Schrift. Zweitknopf: Fläche mit 1 px Rand.
- Fokusring **3 px** in Zweit-Akzent, **2 px** Abstand.
- **Genau ein** Hauptknopf pro Bildschirmhöhe. Prüfen: Im Hero und im Abschluss je ein Akzent-Knopf, sonst keiner.
- Text des Knopfes: **„Beispielsalon ausprobieren“** (aus `LANDING.md`).

### Handy zuerst (unverändert)
- Gestaltet für **360 px** Breite, kein seitliches Scrollen. Prüfen: `document.documentElement.scrollWidth <= window.innerWidth` bei 360 px.
- Maximale Inhaltsbreite **1120 px**.

---

## Teil 2 · Darf mutiger sein

Hier darf die Landingpage von der App abweichen. Die Grenzen stehen dabei, damit „mutig“ nicht „laut“ wird.

### 1 · Größe der Hero-Überschrift
| Regel | Wert | Prüfen |
|---|---|---|
| Schriftgröße | `clamp(2.5rem, 9vw, 5.5rem)` (40 px am Handy, 88 px am Desktop) | Inspektor bei 360 px und 1440 px |
| Zeilenhöhe | **1,05** | Inspektor |
| Maximale Breite | **18ch**, linksbündig | Inspektor |
| Gewicht | Sora **700**, Farbe = Textfarbe | Inspektor |
| Zeilenumbruch | `text-wrap: balance` | Inspektor |
| Inhalt | der **erste** Satz des Versprechens aus `LANDING.md`: „Dein Telefon darf klingeln, wenn du es willst.“ | Textvergleich |
| Darunter | der **zweite** Satz „Kundinnen buchen selbst, du schneidest.“ in 20 px, gedämpfte Farbe, danach der Knopf | Sichtprüfung |
| Über der Überschrift | „Für Friseurinnen, die allein im Salon stehen.“ in 16 px, gedämpfte Farbe | Sichtprüfung |
| Gesamthöhe Hero am Handy | Der Knopf endet innerhalb der ersten **740 px** (360×740) | Inspektor |

Die App nutzt höchstens 32 px. Alle anderen Überschriften der Landingpage bleiben bei **32 px**, damit nur der Hero laut ist.

### 2 · Abstände
| Regel | Wert | Prüfen |
|---|---|---|
| Hero-Höhe | mindestens **85svh**, Inhalt vertikal mittig | Inspektor bei 360×740 |
| Abstand zwischen Abschnitten | `padding-block: clamp(5rem, 12vw, 9rem)` (80 bis 144 px) | Inspektor |
| Abstand Überschrift → Text | **24 px** | Inspektor |
| Abstand Text → Knopf | **32 px** | Inspektor |
| Zeilenlänge Fließtext | höchstens **62ch** | Inspektor |
| Alle Abstände | Vielfache von **4 px** | CSS-Durchsicht |

### 3 · Hintergrundidee: Riffelglas
Der Hintergrund des Hero erinnert an Riffelglas, wie ein Salonspiegel. Er entsteht nur mit CSS, ohne Bilddatei und ohne Skript.

| Regel | Wert | Prüfen |
|---|---|---|
| Streifen | senkrechte Streifen, Breite **24 px** (`repeating-linear-gradient(90deg, …)`) | CSS-Durchsicht |
| Streifenkontrast | Unterschied zwischen heller und dunkler Bahn **höchstens 5 %** Helligkeit | Pipette an zwei Bahnen |
| Farbfläche dahinter | ein weicher Verlauf von Hintergrund zu Zweit-Akzent mit **höchstens 18 %** Deckkraft | CSS-Durchsicht |
| Text darauf | Überschrift und Text behalten **≥ 4,5:1** Kontrast an jeder Stelle des Hero | Kontrast-Prüfer an hellster und dunkelster Stelle |
| Nur im Hero | Ab dem zweiten Abschnitt ist der Hintergrund eine **einfarbige Fläche** (`#F3F4F7` bzw. `#14151A`) | Sichtprüfung |
| Bild vom Vorbild | **Kein** Logo, Text oder Bild der Referenzseite wird übernommen | Dateiliste: keine Datei aus `02-referenzen` im Build |
| Der Hintergrund bewegt sich nicht | Er ist unabhängig von „Bewegung reduzieren“ immer still | Sichtprüfung |

### 4 · Bewegung: genau eine
**Die drei Schritte von „So geht’s“ erscheinen nacheinander, wenn man zu ihnen scrollt.** Sonst bewegt sich nichts auf der Seite (Prompt 8).

| Regel | Wert | Prüfen |
|---|---|---|
| Auslöser | Abschnitt „So geht’s“ erreicht **30 %** Sichtbarkeit (`IntersectionObserver` oder Motion `whileInView`) | Scrollen |
| Ablauf | Schritt 1, dann 2, dann 3, **120 ms** Versatz | Zeitlupe in DevTools |
| Dauer pro Schritt | **600 ms**, Kurve `cubic-bezier(0.2, 0.8, 0.2, 1)` | CSS-Durchsicht |
| Bewegungsweg | von **16 px** tiefer nach 0 | CSS-Durchsicht |
| Deckkraft | Die weiße **Kartenfläche** blendet von **0,6** nach 1, nie darunter. Der **Text hat immer 1,0** (geändert am 09.12.2026: grauer Text käme bei 0,6 nur auf etwa 2,7:1 und würde die 4,5:1-Regel brechen) | CSS-Durchsicht |
| Text immer lesbar | Der Kontrast bleibt in jedem Moment **≥ 4,5:1**; kein Schritt startet unsichtbar | Kontrast-Prüfer im Zeitlupenbild |
| Umsetzung | Kleine eigene Komponente `erscheinen.tsx` (`IntersectionObserver`, Schwelle 0,3 auf der Schrittliste) und CSS in `globals.css`; kein zusätzliches Paket | Dateiliste |
| Läuft nur einmal | Beim Zurückscrollen springt nichts zurück | Scrollen |
| **Bewegung reduzieren** | `@media (prefers-reduced-motion: reduce)` setzt Versatz 0, Deckkraft 1 und Dauer 0: **alles steht sofort da** | siehe unten |
| Ohne JavaScript | Alle drei Schritte stehen sichtbar da | Skript in DevTools abschalten |
| Knöpfe | Nur Farbwechsel, **150 ms**; bei „Bewegung reduzieren“ ebenfalls sofort | Inspektor |

**So prüfst du „Bewegung reduzieren“ in Chrome:** DevTools öffnen (F12) → `Strg+Shift+P` → „Show Rendering“ → bei „Emulate CSS media feature prefers-reduced-motion“ den Wert `reduce` wählen → Seite neu laden. Die drei Schritte müssen ohne Bewegung sofort sichtbar sein.

### 5 · Was nicht mutiger wird
- Keine Videos, keine Animationen im Hintergrund, kein Parallax, keine Zähler, die hochlaufen.
- Keine zweite Schriftfamilie, keine neue Farbe.
- Keine Bilder von Menschen oder Salons, solange wir keine eigenen Fotos haben. Platz für einen echten App-Screenshot ist erlaubt.

---

## Abnahme-Liste (zum Abhaken vor dem Veröffentlichen)
- [ ] Kein seitliches Scrollen bei 360 px
- [ ] Überschrift 40 px bei 360 px, 88 px bei 1440 px
- [ ] Kontrast ≥ 4,5:1 an jeder Textstelle, hell und dunkel
- [ ] Keine Anfrage an Google-Server
- [ ] Genau ein Akzent-Knopf im Hero und einer im Abschluss
- [ ] Mit „Bewegung reduzieren“ steht alles sofort da
- [ ] Ohne JavaScript sind alle Inhalte sichtbar
- [ ] Alle Sätze stimmen mit `LANDING.md` und `FEATURES.md` überein
