@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   KHOI DONG WEB PORTFOLIO TREN MAY CA NHAN
echo ==================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [LOI] May chua cai Node.js. Tai Node.js LTS tai: https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Dang cai dat thu vien lan dau...
  call npm install --legacy-peer-deps
)

echo Dang mo server tai http://localhost:3000 ...
start "" "http://localhost:3000"
call npm run dev
pause
