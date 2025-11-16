@echo off
REM Deploy to Vercel - Simple Batch Script

echo.
echo ======================================
echo Grow a Garden Calculator - Deploy
echo ======================================
echo.

REM Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: Git is not installed!
    echo Download and install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

REM Check if Vercel CLI is installed
where vercel >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Installing Vercel CLI...
    call npm install -g vercel
)

echo.
echo Step 1: Initialize Git
if not exist .git (
    call git init
    call git config user.name "Grow a Garden Calculator"
    call git config user.email "deploy@growagarden.local"
)

echo.
echo Step 2: Add and commit files
call git add .
call git commit -m "Update: Modern UI with card styling and button improvements"

echo.
echo Step 3: Deploy to Vercel
echo This will open your browser for authentication...
echo.
pause
call vercel --prod

echo.
echo Deployment complete! Check https://vercel.com/dashboard for your live site.
pause
