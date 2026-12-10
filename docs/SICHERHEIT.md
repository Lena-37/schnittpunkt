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
| 4 | Convex-Sicherheits-Check (Prompt 21) | Convex ist seit 10.12.2026 angelegt (EU), Schema und Sicherheits-Hilfen (`convex/lib/auth.ts`) stehen, aber es gibt noch keine Funktionen. Der Check läuft, sobald die ersten Funktionen existieren |
| 5 | Impressum und Datenschutz sind noch Entwürfe, nicht aus einem Generator | offen, siehe TASKS.md |

## Test zu Fund 1 (10.12.2026, lokal)
- Alle drei Seiten (`/`, `/impressum`, `/datenschutz`) antworten mit 200 und den vier neuen Headern.
- Seite normal im Browser aufgerufen: lädt wie vorher.
- Seite in einen `iframe` eingebettet: blockiert (leere Fläche).
- Ein Test „abgemeldet / angemeldet mit der richtigen Rolle“ war nicht möglich, weil es noch keine Anmeldung gibt.
