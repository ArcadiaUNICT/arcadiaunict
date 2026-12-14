@echo off
setlocal
cd /d "%~dp0"
set "NPM=npm.cmd"
where npm.cmd >nul 2>nul
if errorlevel 1 if exist "%ProgramFiles%\nodejs\npm.cmd" set "NPM=%ProgramFiles%\nodejs\npm.cmd"
if not exist node_modules call "%NPM%" ci
call "%NPM%" run backup
if errorlevel 1 echo Backup non riuscito.
pause
