# 🚀 QUICK DEPLOYMENT GUIDE

## Super Mudah - Ikuti 3 Langkah Ini:

### **Langkah 1: Download Node.js (jika belum punya)**
- Buka: https://nodejs.org/en/download/
- Download LTS Version
- Install (next-next-next saja)
- **Restart komputer** setelah install

### **Langkah 2: Buka Command Prompt/PowerShell di folder project**
```
cd "c:\Users\IRFAN MAKSUDI\Documents\www.growagardencalculator.com"
```

### **Langkah 3: Jalankan deploy script**

#### **Jika Anda pakai Windows:**
```batch
deploy.bat
```

#### **Jika Anda pakai Mac/Linux:**
```bash
bash deploy.sh
```

---

## Apa yang akan terjadi:

1. ✅ Script akan check dan install Git jika belum ada
2. ✅ Script akan install Vercel CLI otomatis
3. ✅ Browser akan membuka untuk login GitHub
4. ✅ Pilih "Create new project" atau link ke existing project
5. ✅ Tunggu deploy selesai (~1-2 menit)
6. ✅ **SELESAI!** Anda mendapat URL live site

---

## Jika ada error:

**"Node.js not found"**
→ Download dan install dari https://nodejs.org/

**"Git not found"**
→ Download dan install dari https://git-scm.com/

**Permissions error (PowerShell)**
→ Buka PowerShell sebagai Admin dan jalankan:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## Manual Alternative (tanpa script):

Jika script tidak bekerja, jalankan command ini satu per satu:

```bash
# Install Vercel CLI
npm install -g vercel

# Setup Git
git init
git config user.name "YourName"
git config user.email "your@email.com"

# Commit
git add .
git commit -m "Initial deployment"

# Deploy!
vercel --prod
```

---

## Support:

- Vercel Docs: https://vercel.com/docs
- GitHub Pages alternative: https://pages.github.com/
- Need help? Check the README.md file

🎉 **Enjoy your live website!**
