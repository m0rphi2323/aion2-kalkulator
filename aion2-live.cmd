@echo off
title Aion 2 Live
rem Aion 2 Charakter-Kalkulator, Live-Helfer
rem Liest die Dateien, die Questlog (und, falls vorhanden, Shugo) auf diesem PC speichern,
rem und gibt sie nur an die Kalkulator-Seite in deinem Browser weiter.
rem Nichts wird veraendert, nichts wird ins Internet geschickt. Fenster schliessen beendet alles.
set "A2=%TEMP%\aion2-live.ps1"
more +12 "%~f0" > "%A2%"
powershell -NoProfile -ExecutionPolicy Bypass -File "%A2%"
pause
exit /b



$port = 47811
$sites = @('https://m0rphi2323.github.io', 'https://aion2-kalkulator.vercel.app')
$ql = Join-Path $env:APPDATA 'Questlog\aion-2\characters.json'
$sp = Join-Path $env:APPDATA 'gg.shugo.companion\own-power.json'
function Read-Json($path) {
  try {
    $f = New-Object IO.FileStream($path, [IO.FileMode]::Open, [IO.FileAccess]::Read, [IO.FileShare]'ReadWrite,Delete')
    try { $t = (New-Object IO.StreamReader($f, [Text.Encoding]::UTF8)).ReadToEnd().Trim() } finally { $f.Dispose() }
    if ($t.StartsWith('{') -and $t.EndsWith('}')) { return $t }
  } catch { }
  return 'null'
}
function Get-Stamp($path) { if (Test-Path -LiteralPath $path) { return [string](Get-Item -LiteralPath $path).LastWriteTimeUtc.Ticks } else { return '0' } }
function Send-Reply($stream, $status, $origin, $body) {
  $b = [Text.Encoding]::UTF8.GetBytes($body)
  $h = "HTTP/1.1 $status`r`nContent-Type: application/json; charset=utf-8`r`nCache-Control: no-store`r`nVary: Origin`r`nConnection: close`r`nContent-Length: $($b.Length)`r`n"
  if ($origin) { $h += "Access-Control-Allow-Origin: $origin`r`nAccess-Control-Allow-Private-Network: true`r`nAccess-Control-Allow-Methods: GET`r`n" }
  $h = [Text.Encoding]::ASCII.GetBytes($h + "`r`n")
  $stream.Write($h, 0, $h.Length); $stream.Write($b, 0, $b.Length); $stream.Flush()
}
$server = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback, $port)
try { $server.Start() } catch { Write-Host 'Der Helfer laeuft schon in einem anderen Fenster. / The helper is already running.'; return }
Write-Host ''
Write-Host '  Aion 2 Live laeuft. Dieses Fenster offen lassen, minimieren ist ok.'
Write-Host '  Aion 2 Live is running. Keep this window open, minimizing is fine.'
if (-not (Test-Path -LiteralPath $ql)) { Write-Host ''; Write-Host '  Noch keine Questlog-Daten gefunden. Starte Questlog und geh ins Spiel.'; Write-Host '  No Questlog data found yet. Start Questlog and enter the game.' }
$last = ''
while ($true) {
  $c = $server.AcceptTcpClient()
  try {
    $c.ReceiveTimeout = 2000; $c.SendTimeout = 5000
    $s = $c.GetStream(); $buf = New-Object byte[] 8192; $req = ''
    while ($req.IndexOf("`r`n`r`n") -lt 0 -and $req.Length -lt 16384) { $n = $s.Read($buf, 0, $buf.Length); if ($n -le 0) { break }; $req += [Text.Encoding]::ASCII.GetString($buf, 0, $n) }
    $origin = ''; if ($req -match '(?im)^Origin:\s*(\S+)') { $origin = $Matches[1] }
    $hostname = ''; if ($req -match '(?im)^Host:\s*(\S+)') { $hostname = $Matches[1] }
    if (($sites -notcontains $origin) -or ($hostname -ne "localhost:$port")) { Send-Reply $s '403 Forbidden' '' '{}'; continue }
    if ($req.StartsWith('OPTIONS ')) { Send-Reply $s '204 No Content' $origin ''; continue }
    if (-not $req.StartsWith('GET ')) { Send-Reply $s '405 Method Not Allowed' $origin '{}'; continue }
    $stamp = (Get-Stamp $ql) + '-' + (Get-Stamp $sp)
    if ($req -match '^GET /\?t=([0-9\-]*) ' -and $Matches[1] -eq $stamp) { Send-Reply $s '200 OK' $origin ('{"m":"' + $stamp + '"}'); continue }
    Send-Reply $s '200 OK' $origin ('{"m":"' + $stamp + '","q":' + (Read-Json $ql) + ',"p":' + (Read-Json $sp) + '}')
    if ($last -ne $stamp) { $last = $stamp; Write-Host ('  ' + (Get-Date -Format 'HH:mm:ss') + '  Daten an die Seite gegeben / data sent to the page') }
  } catch { } finally { $c.Close() }
}
