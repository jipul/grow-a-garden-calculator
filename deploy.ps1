# Deploy to Vercel Script
# Pastikan Anda sudah install: Git, Node.js, dan Vercel CLI

Write-Host "=== Grow a Garden Calculator - Deployment Script ===" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
$gitExists = $null -ne (Get-Command git -ErrorAction SilentlyContinue)
if (-not $gitExists) {
    Write-Host "❌ Git is not installed. Please install Git from https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Git is installed" -ForegroundColor Green

# Check if Vercel CLI is installed
$vercelExists = $null -ne (Get-Command vercel -ErrorAction SilentlyContinue)
if (-not $vercelExists) {
    Write-Host "❌ Vercel CLI is not installed. Installing now..." -ForegroundColor Yellow
    npm install -g vercel
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to install Vercel CLI. Make sure Node.js is installed." -ForegroundColor Red
        exit 1
    }
}
Write-Host "✅ Vercel CLI is ready" -ForegroundColor Green

Write-Host ""
Write-Host "=== Step 1: Initialize Git Repository ===" -ForegroundColor Cyan

# Initialize git if not already done
if (-not (Test-Path .git)) {
    git init
    git config user.name "Grow a Garden Calculator"
    git config user.email "deployment@growagarden.local"
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git repository already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Step 2: Add and Commit Files ===" -ForegroundColor Cyan

git add .
$commitMessage = "Update: Modern UI improvements - Mutation buttons, Bronto bonus display with card styling"
git commit -m "$commitMessage"

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Files committed" -ForegroundColor Green
} else {
    Write-Host "⚠️ No new changes to commit (or already committed)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== Step 3: Deploy to Vercel ===" -ForegroundColor Cyan
Write-Host "You will be prompted to:" -ForegroundColor Yellow
Write-Host "1. Authenticate with GitHub/GitLab/Bitbucket (browser will open)"
Write-Host "2. Link to existing project or create new one"
Write-Host "3. Configure build settings (leave as default for static site)"
Write-Host ""

vercel --prod

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Deployment successful!" -ForegroundColor Green
    Write-Host "Your site is now live on Vercel" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Check your deployment URL at https://vercel.com/dashboard" -ForegroundColor White
    Write-Host "2. (Optional) Configure custom domain in Vercel dashboard" -ForegroundColor White
} else {
    Write-Host "❌ Deployment failed. Check the error messages above." -ForegroundColor Red
    exit 1
}
