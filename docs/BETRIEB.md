# Betrieb: Was läuft, was alarmiert

Stand: 09.12.2026.

## Ausfall-Alarm (UptimeRobot)
- **Was:** UptimeRobot ruft `https://schnittpunkt-swart.vercel.app` alle 5 Minuten auf (Typ HTTP(s)). Kommt keine gültige Antwort, schickt es eine Mail an Lena.
- **Wer bekommt sie:** nur Lena (die Adresse, die sie bei UptimeRobot angegeben hat). Keine Daten von Nutzerinnen gehen an den Dienst.
- **Kein Schlüssel nötig.** Es liegt nichts davon im Projekt.
- **Was der Alarm nicht kann:** Er sagt nur „nicht erreichbar“. Fehler innerhalb der Seite meldet er nicht.

## Wenn die Alarm-Mail kommt
1. Seite im Browser öffnen. Lädt sie, war es ein kurzer Aussetzer: abwarten, die Entwarnung („Up“) kommt von selbst.
2. Lädt sie nicht: bei Vercel (vercel.com, Projekt `schnittpunkt`) den letzten Deploy ansehen. Fehlgeschlagen? Dann auf den vorherigen Stand zurück (Deployments, „Promote to Production“ beim letzten guten).
3. Prüfen, ob Vercel selbst gestört ist (vercel-status.com).
4. Bleibt es unklar, Claude bitten: „Die Live-Seite ist nicht erreichbar, schau nach.“

## Test des Alarms
Ein zweiter, kurzer Monitor auf `…/testalarm-404` (diese Seite gibt es nicht, sie antwortet mit 404) löst bewusst „Down“ aus. Nach dem Test wird dieser Monitor wieder gelöscht, sonst bekommt Lena dauernd Alarme.

Protokoll: siehe Abschnitt unten, wird nach dem Test ausgefüllt.

## Protokoll
- 09.12.2026: Konto bei UptimeRobot angelegt (Anmeldung über das Handy, die Sicherheitsabfrage am Laptop ging nicht).
- 09.12.2026: Erster Monitor hatte einen Tippfehler in Name und Adresse (`schnittstelle` statt `schnittpunkt`, `http` statt `https`). Von Lena korrigiert auf `https://schnittpunkt-swart.vercel.app`. Nicht von Claude nachgeprüft, weil kein Zugang zum Konto: bei Gelegenheit einmal in der Monitor-Liste ansehen.
- 09.12.2026: Testalarm ausgelöst mit `…/testalarm-404`. Status wurde „Down“, die Alarm-Mail kam bei Lena an. Der Alarm funktioniert.
- Offen: Test-Monitor `TESTALARM` von Lena löschen (Stand: noch nicht bestätigt).
