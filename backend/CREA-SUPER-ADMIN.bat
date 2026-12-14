@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js non trovato. & pause & exit /b 1)
set "NPM=npm.cmd"
where npm.cmd >nul 2>nul
if errorlevel 1 if exist "%ProgramFiles%\nodejs\npm.cmd" set "NPM=%ProgramFiles%\nodejs\npm.cmd"
if not exist .env node scripts-setup-env.mjs
if not exist node_modules call "%NPM%" ci
call "%NPM%" run migrate
if errorlevel 1 goto errore
call "%NPM%" run create-super-admin
if errorlevel 1 goto errore
echo Operazione completata.
pause
exit /b 0
:errore
echo Operazione non completata. Controlla l'errore mostrato.
pause
exit /b 1
