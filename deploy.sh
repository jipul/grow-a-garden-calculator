#!/bin/bash
# Deploy to Vercel - Setup & Deploy Script

echo ""
echo "=========================================="
echo "Grow a Garden Calculator - Deploy Setup"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${CYAN}Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Download from: https://nodejs.org/en/download/"
    exit 1
fi
echo -e "${GREEN}✅ Node.js is installed$(node --version)${NC}"

# Check Git
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git is not installed${NC}"
    echo "Download from: https://git-scm.com/download/"
    exit 1
fi
echo -e "${GREEN}✅ Git is installed$(git --version)${NC}"

# Install Vercel CLI
echo ""
echo -e "${CYAN}Installing Vercel CLI...${NC}"
npm install -g vercel
echo -e "${GREEN}✅ Vercel CLI installed${NC}"

# Initialize Git
echo ""
echo -e "${CYAN}Step 1: Initialize Git Repository${NC}"
if [ ! -d .git ]; then
    git init
    git config user.name "Grow a Garden Calculator"
    git config user.email "deploy@growagarden.local"
    echo -e "${GREEN}✅ Git repository initialized${NC}"
else
    echo -e "${GREEN}✅ Git repository already exists${NC}"
fi

# Add and commit
echo ""
echo -e "${CYAN}Step 2: Add and commit files${NC}"
git add .
git commit -m "Update: Modern UI with card styling and button improvements"
echo -e "${GREEN}✅ Files staged and committed${NC}"

# Deploy
echo ""
echo -e "${CYAN}Step 3: Deploy to Vercel${NC}"
echo -e "${YELLOW}You will be prompted to authenticate with GitHub/GitLab/Bitbucket${NC}"
echo ""
vercel --prod

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ Deployment successful!${NC}"
    echo "Your site is now live on Vercel"
    echo "Check: https://vercel.com/dashboard"
else
    echo -e "${RED}❌ Deployment failed${NC}"
    exit 1
fi
