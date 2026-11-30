@echo off
rem Dwuklik: instaluje zaleznosci (tylko za pierwszym razem) i otwiera aplikacje w przegladarce.
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Brak Node.js. Zainstaluj wersje LTS z https://nodejs.org i uruchom ponownie.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Instalowanie zaleznosci...
  call npm install
  if errorlevel 1 (
    pause
    exit /b 1
  )
)

echo Aplikacja startuje. Zamknij to okno, aby ja zatrzymac.
call npm run dev -- --open
pause
