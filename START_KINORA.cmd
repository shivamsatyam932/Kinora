@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22.13 or newer is required. Please install Node.js, then run again.
  pause
  exit /b 1
)
echo Starting Kinora at http://localhost:3000
start "Kinora local server" cmd /k "node server.mjs"
powershell -NoProfile -Command "$deadline=(Get-Date).AddSeconds(15); do {try {$r=Invoke-WebRequest -UseBasicParsing http://localhost:3000/ -TimeoutSec 1; if($r.StatusCode -eq 200){Start-Process 'http://localhost:3000'; exit 0}}catch{}; Start-Sleep -Milliseconds 500} while((Get-Date) -lt $deadline); Write-Host 'Server did not respond; check the Kinora server window.'"
