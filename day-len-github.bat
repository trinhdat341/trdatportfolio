@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   DAY TOAN BO CODE LEN GITHUB (BAO GOM .github)
echo ==================================================
echo.

where git >nul 2>nul
if %errorlevel% neq 0 (
  echo [LOI] May chua cai Git. Tai Git tai: https://git-scm.com/
  pause
  exit /b 1
)

set /p REPO_URL="Dan link repo GitHub cua ban (vi du https://github.com/user/repo.git): "
if "%REPO_URL%"=="" (
  echo [LOI] Ban chua nhap link repo GitHub.
  pause
  exit /b 1
)

if not exist ".git" (
  git init
)

git add -A
git commit -m "Cap nhat toan bo code portfolio va workflow tu chay web"
git branch -M main

git remote remove origin >nul 2>nul
git remote add origin "%REPO_URL%"

echo.
echo Dang day code len nhanh main...
git push -u origin main --force

if %errorlevel% equ 0 (
  echo.
  echo [THANH CONG] Da day xong! Vao GitHub -> Settings -> Pages -> chon Source: GitHub Actions.
) else (
  echo.
  echo [LOI] Khong day duoc code. Kiem tra lai quyen dang nhap GitHub hoac link repo.
)
pause
