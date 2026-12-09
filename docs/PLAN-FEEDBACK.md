# Plan: Feedback-Schleife (Prompt 19)

Stand: 09.12.2026. **Teil 4 ist als Vorlage gebaut** (`docs/waechter/feedback.md`). Teil 1 bis 3 sind nur geplant, denn sie brauchen Convex, Login und ein Admin-Board, die es noch nicht gibt. Nach jedem Teil wartet Claude auf Lenas OK.

## Teil 1: Feedback-Knopf (braucht Convex und Login)
- Tabelle `feedback`: Text (Länge begrenzt), Status `neu` | `freigegeben` | `abgelehnt`, Zeitpunkt, Verweis auf die Person (nur als interne Kennung, nie in GitHub).
- Funktion mit Argument-Validator, Anmeldung über `ctx.auth` (nicht über Argumente), **höchstens 5 Einträge pro Person und Tag** (Zählung über Index auf Person und Tag).
- Knopf nur für angemeldete User, Hinweistext: „Dein Feedback kann als anonymer Vorschlag auf GitHub landen.“ (Datenschutz klären, bevor der Knopf live geht.)

## Teil 2: Admin-Board (braucht Rollen)
- Liste der Einträge mit Status `neu`, Knöpfe „Freigeben“ und „Ablehnen“. Nur für die Rolle Admin (siehe `docs/RECHTE.md`, falls vorhanden, sonst `docs/SPEC.md`).
- Funktionen prüfen die Rolle selbst serverseitig.

## Teil 3: Freigeben legt ein GitHub-Issue an
- Convex-Action beim Freigeben: legt im Repo `Lena-37/schnittpunkt` ein Issue an, Label `freigegeben`. Inhalt: nur der Feedback-Text, **ohne Namen und E-Mails**.
- **Fine-grained Token** (GitHub, Settings, Developer settings, Personal access tokens, Fine-grained): nur dieses eine Repository, nur Bereich **Issues: Read and write**, kurze Laufzeit (z. B. 90 Tage, Erinnerung eintragen). Wird einmal angezeigt. Er geht über den Key-Weg (Lena tippt ihn selbst) in die Convex-Umgebung, nie in Code, Chat oder Git. Claude führt Lena Schritt für Schritt durch die Seiten.
- **Kein GitHub Actions.**
- Eintrag in `docs/RECHT.md`: GitHub als Empfänger (Zweck, Land, AVV).

## Teil 4: Wächter (gebaut als Vorlage)
Siehe `docs/waechter/feedback.md`. Läuft sofort von Hand oder täglich als geplante Aufgabe. Braucht `gh` (noch nicht installiert) und die Labels `pr-offen` und `braucht-lena`.
