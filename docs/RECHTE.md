# RECHTE · Wer darf was?

Stand: 09.12.2026 · Grundlage für den Sicherheits-Check (Prompt 21). Gilt für jede Convex-Funktion.

## Die drei Rollen
| Rolle | Hat ein Konto? | Wer ist das? |
|---|---|---|
| **Inhaberin** | ja | Gründet den Salon, sieht und ändert alles in ihrem Salon |
| **Mitarbeitende** | ja | Gehört zu genau einem Salon, sieht den Kalender |
| **Kundin** | nein | Bucht über den öffentlichen Link |

## Wer darf was
| Aktion | Inhaberin | Mitarbeitende | Kundin | Nicht angemeldet |
|---|---|---|---|---|
| Salon anlegen und ändern | ✅ (eigener) | ❌ | ❌ | ❌ |
| Leistungen anlegen, ändern, löschen | ✅ (eigener Salon) | ❌ | ❌ | ❌ |
| Öffnungszeiten ändern | ✅ | ❌ | ❌ | ❌ |
| Mitarbeitende einladen | ✅ | ❌ | ❌ | ❌ |
| Kalender mit allen Buchungen sehen | ✅ | ✅ (eigener Salon) | ❌ | ❌ |
| Buchung absagen oder verschieben | ✅ | ✅ | ❌ | ❌ |
| Freie Zeiten eines Salons ansehen | ✅ | ✅ | ✅ | ✅ |
| Buchung anlegen | ✅ | ✅ | ✅ | ✅ (mit Spam-Schutz) |
| Eigene Buchung per Absage-Link stornieren | – | – | ✅ | ✅ (mit geheimem Link) |
| Kundendaten (Name, Kontakt) anderer sehen | ✅ (eigener Salon) | ✅ (eigener Salon) | ❌ | ❌ |

## Grundregeln
1. **Ein Salon sieht nie die Daten eines anderen Salons.** Jede Abfrage prüft den Salon der angemeldeten Person.
2. **Öffentliche Antworten enthalten nie Kundendaten.** „Freie Zeiten“ zeigen nur belegt oder frei, ohne Namen.
3. **Der Absage-Link enthält ein langes Zufalls-Token** und nie eine fortlaufende Nummer.
4. **Admin-Funktionen** (z. B. alle Salons zählen für den Wochenbericht) sind interne Funktionen und nie öffentlich erreichbar.
