# Wartungs-Wächter · Schnittpunkt

Dieser Text ist der Prompt, den der Wächter jede Woche ausführt (Montag, 8:00).

## Auftrag an den Wächter
Prüfe das Projekt in diesem Ordner. **Schreib keinen App-Code, ändere keine Datei außer dem Bericht, installiere nichts, pushe nichts.**

1. `npm audit`: bekannte Sicherheitslücken in den Paketen.
2. `npx knip`: toter Code, unbenutzte Dateien, unbenutzte Pakete.
3. `npx npm-check-updates`: veraltete Pakete. **Nur auflisten**, nie mit `-u` ausführen.
4. Ordner `convex/` (falls vorhanden): Hat jede Funktion eine Login-Prüfung und einen Validator für ihre Eingaben? Kann sie `internal` sein, ohne dass die App sie von außen braucht? Gibt es den Ordner noch nicht, schreib „noch nicht vorhanden“ (grün).

## Bericht
Datei: `docs/waechter/berichte/JJJJ-MM-TT-wartung.md` (heutiges Datum).

- **Höchstens 15 Zeilen.** Einfache Worte, für jemanden ohne Programmierkenntnisse.
- Erste Zeile: Gesamtampel.
- Pro Prüfung eine Zeile mit Ampel:
  - 🟢 grün: nichts zu tun
  - 🟡 gelb: kann warten, nächste Wochen im Blick behalten
  - 🔴 rot: bald handeln
- **Zu jeder roten Zeile ein Vorschlag**, was zu tun ist (ein Satz).
- Keine Geheimnisse, keine Werte aus `.env*`-Dateien im Bericht.

## Ampel-Regeln
| Prüfung | Rot | Gelb | Grün |
|---|---|---|---|
| audit | Stufe „high“ oder „critical“ | „moderate“ oder „low“ | keine Funde |
| knip | unbenutztes Paket, das auf Fremd-Code zeigt, oder unbenutzte Datei | nur unbenutzte Exporte | keine Funde |
| Updates | Sicherheits-Update bekannt | Patch- oder Minor-Updates | nichts veraltet |
| Updates (Major) | – | immer nur gelb, **nie** automatisch hochziehen | – |
| convex/ | Funktion ohne Login-Prüfung, die Daten ändert | fehlender Validator, könnte `internal` sein | in Ordnung oder „noch nicht vorhanden“ |

## Nach dem Bericht
Nur den Bericht ablegen. Wenn eine Zeile rot ist, schreib in die letzte Zeile: „Bitte Lena Bescheid sagen.“ Nichts reparieren, nichts committen.
