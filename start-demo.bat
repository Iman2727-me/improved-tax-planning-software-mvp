@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. Install it from https://nodejs.org and run this again.
  pause
  exit /b 1
)
if not exist node_modules call npm ci
if errorlevel 1 (
  echo Install failed. See the messages above.
  pause
  exit /b 1
)
call npm run demo
pause
