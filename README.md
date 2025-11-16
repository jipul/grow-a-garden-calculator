# Grow a Garden Calculator

A web-based calculator tool for the "Grow a Garden" game that helps players calculate pet weights, abilities, and other game values.

## Features

- 🐾 **Pet Calculations**: Calculate pet weight by age, ability values, and egg hatch speeds
- 🌱 **Plant Value Calculator**: Calculate plant values based on mutations and modifiers
- 🎯 **Mutation Selector**: Interactive mutation and modifier selection with visual feedback
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
├── index                  # Main HTML file (served as index.html)
├── css/                   # Stylesheets
│   ├── general_modern.css
│   ├── desktop.css
│   └── mobile.css
├── javascript/
│   ├── pets.js           # Pet calculation logic
│   └── secret.js         # Secret data
├── images/
│   └── pets/             # Pet images
└── vercel.json           # Vercel configuration
```

## Deployment to Vercel

### Prerequisites
- Git installed
- GitHub/GitLab/Bitbucket account
- Vercel account (free)

### Steps to Deploy

1. **Initialize Git Repository**
   ```bash
   cd path/to/www.growagardencalculator.com
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Vercel**
   - Go to [https://vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Select the repository
   - Framework: Select "Other" (for static site)
   - Click "Deploy"

4. **Configure Custom Domain** (Optional)
   - After deployment, go to Project Settings → Domains
   - Add your custom domain (e.g., www.growagardencalculator.com)

### Environment

The site is a static HTML/CSS/JavaScript application and requires no build process.

## Local Development

Simply open `index` file in your browser:
```bash
# Or use a local server
python -m http.server 8000
# Visit http://localhost:8000
```

## Files Modified

- Added `vercel.json` for Vercel configuration
- Added `.gitignore` for Git
- UI improvements for mutation and bonus multiplier buttons

## License

This is a fan-made tool for the Grow a Garden game.
