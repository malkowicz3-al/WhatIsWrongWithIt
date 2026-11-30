@echo off
rem Dwuklik: instaluje zaleznosci (tylko za pierwszym razem) i otwiera aplikacje w przegladarce.
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Brak Node.js. Zainstaluj wersje LTS z https://nodejs.org i uruchom ponownie.
  pause
  exit /b 1
)

rem Sprawdzamy plik vite, a nie sam katalog: przerwana instalacja zostawia niepelne node_modules.
if not exist node_modules\.bin\vite.cmd (
  echo Instalowanie zaleznosci...
  call npm install
  if errorlevel 1 (
    rem Siec firmowa z inspekcja SSL: ponow z certyfikatami z magazynu Windows (Node 22.15+).
    echo Ponawiam instalacje z certyfikatami systemu Windows...
    set "NODE_OPTIONS=--use-system-ca"
    call npm install
    if errorlevel 1 (
      echo Instalacja nie powiodla sie. Jesli blad dotyczy certyfikatu, zaktualizuj Node.js do 22.15+
      echo albo wskaz certyfikat firmowy: npm config set cafile C:\sciezka\do\certyfikatu.pem
      pause
      exit /b 1
    )
  )
)

echo Aplikacja startuje. Zamknij to okno, aby ja zatrzymac.
call npm run dev -- --open
pause
