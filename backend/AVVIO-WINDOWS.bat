@echo off
setlocal
cd /d "%~dp0"
title Arcadia UNICT - Avvio backend locale

echo ============================================
echo       ARCADIA UNICT - BACKEND LOCALE
echo ============================================

where node >nul 2>nul
if errorlevel 1 (
  echo ERRORE: Node.js non risulta nel PATH.
  echo Installa Node.js LTS e riapri il terminale.
  echo https://nodejs.org/en/download
  pause
  exit /b 1
)

set "NPM=npm.cmd"
where npm.cmd >nul 2>nul
if errorlevel 1 (
  if exist "%ProgramFiles%\nodejs\npm.cmd" set "NPM=%ProgramFiles%\nodejs\npm.cmd"
  if not exist "%ProgramFiles%\nodejs\npm.cmd" (
    echo ERRORE: npm.cmd non trovato. Node.js e' presente ma npm non e' nel PATH.
    echo Verifica l'installazione di Node.js oppure reinstalla la versione LTS.
    pause
    exit /b 1
  )
)

echo Node: 
node -v
echo npm:
call "%NPM%" --version
if errorlevel 1 goto errore

if not exist .env (
  echo Configurazione iniziale: creo .env e una chiave di sessione casuale.
  node scripts-setup-env.mjs
  if errorlevel 1 goto errore
) else (
  echo File .env esistente: non verra' sovrascritto.
)

if not exist node_modules (
  echo Dipendenze non presenti: installazione da package-lock.json...
  call "%NPM%" ci
  if errorlevel 1 goto errore
) else (
  echo Dipendenze gia' presenti: nessuna reinstallazione.
)

echo Verifica compilazione TypeScript...
call "%NPM%" run build
if errorlevel 1 goto errore

echo Applico le migrazioni SQLite (operazione ripetibile)...
call "%NPM%" run migrate
if errorlevel 1 goto errore

echo.
echo Backend in avvio. Lascia aperta questa finestra.
echo Test: http://127.0.0.1:4000/api/health
echo Home API: http://127.0.0.1:4000/
echo Premi CTRL+C per fermare il server.
echo.
call "%NPM%" run dev
exit /b %errorlevel%

:errore
echo.
echo ERRORE durante l'avvio. Leggi il messaggio qui sopra.
pause
exit /b 1
