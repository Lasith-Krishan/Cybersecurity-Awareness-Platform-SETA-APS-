# 🚀 QUICK START: Fix GitHub Upload Issue

## Your Situation
- ✅ Project is ready and working
- ❌ Can't upload to YOUR GitHub (currently linked to Wishwa-DK)
- ⚠️ Git configured as LasithKrishan

---

## 🎯 FASTEST SOLUTION (5 Minutes)

### **Step 1: Create Your Own Repository**
1. Go to: https://github.com/new
2. Repository name: `APS-Lanka-Cybersecurity-Platform` (or your choice)
3. **Keep it PRIVATE** (recommended for now)
4. **DON'T** check "Initialize with README"
5. Click "Create repository"

### **Step 2: Change Your Git Configuration**
Open PowerShell in your project folder and run:

```powershell
# Replace with YOUR GitHub username and email
git config user.name "YOUR-GITHUB-USERNAME"
git config user.email "YOUR-GITHUB-EMAIL@example.com"

# Remove old remote
git remote remove origin

# Add your new repository (replace YOUR-USERNAME and YOUR-REPO-NAME)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Verify
git remote -v
```

### **Step 3: Push to Your Repository**
```powershell
# Final safety check - .env should NOT appear here
git status

# Push to your repository
git push -u origin main
```

---

## ⚠️ CRITICAL: Before Step 3

**VERIFY .env is NOT being tracked:**
```powershell
git ls-files | Select-String ".env"
```

✅ **Should show:** `.env.example` and `.env.production` ONLY  
❌ **Should NOT show:** `.env` (without extension or with .local)

**If `.env` appears, STOP and get help!**

---

## 🔐 After First Push

### **Rotate Your Credentials** (IMPORTANT!)
Your `.env` contains real MongoDB credentials. After pushing:

1. **Change MongoDB Password:**
   - Go to MongoDB Atlas
   - Database Access → Edit User
   - Change password for `wishwa16diwanka_db_user`
   - Update your local `.env` file

2. **Generate New JWT Secret:**
   ```powershell
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
   Copy output and update `JWT_SECRET` in `.env`

3. **Update SESSION_SECRET** too (use same command)

---

## 📝 Example with Real Values

Replace these in the commands above:

```
YOUR-GITHUB-USERNAME → john-doe
YOUR-GITHUB-EMAIL → john@example.com  
YOUR-REPO-NAME → APS-Lanka-Platform
```

**Full command example:**
```powershell
git config user.name "john-doe"
git config user.email "john@example.com"
git remote remove origin
git remote add origin https://github.com/john-doe/APS-Lanka-Platform.git
git push -u origin main
```

---

## 🆘 Troubleshooting

### **"Authentication failed" error:**
- GitHub removed password authentication
- Use Personal Access Token (PAT):
  1. Go to: https://github.com/settings/tokens
  2. Generate new token (classic)
  3. Select: `repo` (all), `workflow`, `admin:org`
  4. Copy token
  5. Use token as password when pushing

### **"Permission denied" error:**
- Check repository URL is correct
- Verify you're logged in to correct GitHub account
- Try: `gh auth login` (if you have GitHub CLI)

### **".env file appears in git status":**
- **STOP! Don't commit!**
- Run: `git reset HEAD .env`
- Verify with: `git status`
- Contact for help if still appears

---

## ✅ Success Indicators

You'll know it worked when:
1. No errors during `git push`
2. GitHub shows your repository with all files
3. `.env` is NOT visible in GitHub repository
4. Your commits show YOUR name, not LasithKrishan

---

## 📚 Full Documentation

For detailed explanations, see:
- `GIT_SETUP_INSTRUCTIONS.md` - Complete Git setup guide
- `SECURITY_NOTICE.md` - Security best practices
- `PROJECT_HEALTH_CHECK.md` - Full project analysis

---

## 🎓 Academic Note

If this is a team project with Wishwa-DK and LasithKrishan:
- Keep the current repository
- Just fix your Git identity
- Add yourself as collaborator

If this is your individual project:
- Create your own repository (this guide)
- Credit collaborators in README

---

**Time to Complete:** ~5 minutes  
**Risk Level:** Safe (no files modified)  
**Next Action:** Start with Step 1 above

---

**Need Help?** Run `git status` and `git remote -v` and share the output.
