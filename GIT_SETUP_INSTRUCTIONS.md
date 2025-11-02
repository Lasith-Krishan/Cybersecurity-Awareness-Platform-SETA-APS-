# 🔧 Git Configuration & GitHub Setup Instructions

## Current Repository Configuration

**Repository:** `https://github.com/Wishwa-DK/APS-Lanaka-SETA-Web-App.git`  
**Current Git User:** LasithKrishan (lasithkrishan2003@gmail.com)  
**Repository Owner:** Wishwa-DK

---

## 🎯 ISSUE: Cannot Upload to Your Own GitHub

You mentioned you can't upload this to **your** GitHub account because it's currently configured for the **Wishwa-DK** account.

### **SOLUTION OPTIONS:**

---

## **Option 1: Fork or Transfer Repository** (Recommended for Personal Use)

If you want this project in **your own GitHub account**:

### Step 1: Create a new repository in YOUR GitHub account
1. Go to https://github.com/new
2. Create a new repository (e.g., `APS-Lanka-Platform-Personal`)
3. **DO NOT** initialize with README

### Step 2: Change remote URL to your repository
```bash
# Remove current remote
git remote remove origin

# Add your new repository
git remote add origin https://github.com/YOUR-USERNAME/APS-Lanka-Platform-Personal.git

# Configure your Git identity
git config user.name "YOUR-GITHUB-USERNAME"
git config user.email "your-github-email@example.com"

# Push to your repository
git push -u origin main
```

---

## **Option 2: Keep Contributing to Wishwa-DK's Repository**

If you're working as part of a team with Wishwa-DK:

### Keep current setup but fix author name:
```bash
# Option A: Use your own identity
git config user.name "YOUR-NAME"
git config user.email "your-email@example.com"

# Option B: Keep LasithKrishan identity (if that's correct)
# No changes needed - current setup is fine
```

Then push normally:
```bash
git push origin main
```

---

## **Option 3: Work on Both Repositories**

Maintain both the original and your personal copy:

```bash
# Keep original remote
git remote rename origin wishwa-dk

# Add your repository as another remote
git remote add personal https://github.com/YOUR-USERNAME/APS-Lanka-Platform.git

# Configure your identity
git config user.name "YOUR-USERNAME"
git config user.email "your-email@example.com"

# Push to Wishwa-DK's repo
git push wishwa-dk main

# Push to your personal repo
git push personal main
```

---

## 🔍 Verify Your Configuration

Check your current setup:
```bash
# Check remotes
git remote -v

# Check user configuration
git config user.name
git config user.email

# Check repository status
git status
```

---

## ⚠️ IMPORTANT BEFORE PUSHING

**ALWAYS verify you're not committing sensitive data:**

```bash
# Check what will be committed
git status

# Review changes
git diff

# Verify .env is NOT being tracked
git ls-files | Select-String ".env"
```

If `.env` appears, **STOP** and remove it:
```bash
git rm --cached .env
git commit -m "Remove .env from tracking"
```

---

## 🚀 Safe Push Workflow

```bash
# 1. Check status
git status

# 2. Stage changes (if any)
git add .

# 3. Commit with descriptive message
git commit -m "Your commit message here"

# 4. Pull latest changes (if working with team)
git pull origin main

# 5. Push safely
git push origin main
```

---

## 🆘 Troubleshooting

### **Authentication Issues:**

If you get authentication errors pushing to GitHub:

1. **Use Personal Access Token (PAT):**
   - Go to GitHub Settings → Developer settings → Personal access tokens
   - Generate new token (classic)
   - Use token as password when prompted

2. **Or use GitHub CLI:**
   ```bash
   gh auth login
   ```

### **Permission Denied:**

If you can't push to Wishwa-DK's repository:
- You need to be added as a collaborator
- Ask Wishwa-DK to add you in: Repository Settings → Collaborators

---

## 📝 Recommended: Create Your Own Repository

**For this academic project, I recommend creating your own repository:**

1. Create new repo in YOUR account
2. Change remote to your repository
3. Update all documentation to reflect your ownership
4. Credit Wishwa-DK in README if this was collaborative work

**Example README Credit:**
```markdown
## Acknowledgments
This project was developed as part of [course name] at SLIIT.
Special thanks to Wishwa-DK for collaboration and support.
```

---

## ✅ Next Steps

1. **Decide which option fits your needs** (1, 2, or 3 above)
2. **Run the appropriate commands** from your chosen option
3. **Verify configuration** with `git remote -v` and `git config user.name`
4. **Test push** to ensure it works
5. **Review SECURITY_NOTICE.md** before any push

---

**Need Help?** Run:
```bash
git config --list
git remote -v
git status
```
And share the output for specific guidance.
