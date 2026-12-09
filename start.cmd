@echo off
setlocal
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required for separate devices on the same Wi-Fi.
  echo Open dist\index.html in your browser to play on this computer.
  pause
  exit /b 1
)
node "%~dp0server.cjs"
pause
