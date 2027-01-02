@echo off
title Aion 2 Live
rem Aion 2 Charakter-Kalkulator, Live-Helfer
rem Kopiert alle 5 Sekunden die Charakterdatei der Questlog-App (und Kampfkraft, Charaktere
rem und Pets aus der Shugo-App, falls vorhanden) in den Ordner Aion2-Live neben dieser Datei.
rem Mehr passiert nicht: nichts am Spiel, nichts im Internet. Fenster schliessen beendet es.
set "VON=%APPDATA%\Questlog\aion-2\characters.json"
set "SHUGO=%APPDATA%\gg.shugo.companion\own-power.json"
set "PETS=%APPDATA%\gg.shugo.companion\pets.json"
set "CHARS=%APPDATA%\gg.shugo.companion\routine.json"
set "ZIEL=%~dp0Aion2-Live"
if not exist "%ZIEL%\" mkdir "%ZIEL%"
echo.
echo   Aion 2 Live laeuft. Fenster offen lassen, minimieren ist ok.
echo   Aion 2 Live is running. Keep this window open, minimizing is fine.
echo.
echo   Jetzt auf der Seite "Ordner waehlen" klicken und diesen Ordner nehmen:
echo   Now click "Choose folder" on the page and pick this folder:
echo   "%ZIEL%"
if not exist "%VON%" if not exist "%PETS%" echo.
if not exist "%VON%" if not exist "%PETS%" echo   Noch keine Daten da. Starte Questlog oder Shugo.GG und geh ins Spiel.
if not exist "%VON%" if not exist "%PETS%" echo   No data yet. Start Questlog or Shugo.GG and enter the game.
:weiter
if exist "%VON%" xcopy "%VON%" "%ZIEL%\" /d /y /q >nul 2>nul
if exist "%SHUGO%" xcopy "%SHUGO%" "%ZIEL%\" /d /y /q >nul 2>nul
if exist "%PETS%" xcopy "%PETS%" "%ZIEL%\" /d /y /q >nul 2>nul
if exist "%CHARS%" xcopy "%CHARS%" "%ZIEL%\" /d /y /q >nul 2>nul
timeout /t 5 /nobreak >nul
goto weiter
