# Aion 2 Charakter-Kalkulator

Gear- und Stat-Kalkulator für Aion 2 Global, Deutsch und Englisch: https://m0rphi2323.github.io/aion2-kalkulator/

- `index.html`: die fertige Seite, eine einzige Datei
- `api/`: kleines Relay für die Charakter-Suche (Vercel-Funktion), reicht nur öffentliche NC-Charakterdaten weiter
- `aion2-live.cmd`: optionaler Live-Helfer für Windows. Kopiert alle 5 Sekunden `%APPDATA%\Questlog\aion-2\characters.json` (und die Kampfkraft aus der Shugo-App, falls vorhanden) in den Ordner `Aion2-Live` neben sich. Die Seite liest diesen Ordner nach Freigabe im Browser
- `src/`: Quelldateien. Nach Änderungen `python3 src/build.py .` ausführen, das baut `index.html` und `api/` neu

Inoffizielles Fan-Projekt, nicht mit NC verbunden.
