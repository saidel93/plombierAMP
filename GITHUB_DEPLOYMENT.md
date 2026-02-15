# 🚀 GitHub & Netlify Deployment Guide

Complete guide to deploy your plumbing website from GitHub to Netlify.

---

## 📋 Prerequisites

- ✅ [GitHub account](https://github.com) (free)
- ✅ [Netlify account](https://netlify.com) (free)
- ✅ Git installed on your computer
- ✅ Node.js 18+ installed

---

## 🎯 Step-by-Step Deployment

### Step 1: Prepare Your Project

1. **Download the project folder**
2. **Open terminal/command prompt** in the project folder
3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Test locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to verify it works.

5. **Update your information:**
   - Replace `09XXXXXXXX` with your phone number
   - Replace `contact@plombier-pro-idf.fr` with your email
   - Replace `15 Avenue de la République, 75011 Paris` with your address

   **Find and replace in files:**
   ```bash
   # Search for these in app/page.tsx and app/blog/page.tsx
   - 09XXXXXXXX → Your phone
   - contact@plombier-pro-idf.fr → Your email
   - 33XXXXXXXXX → Your WhatsApp (in floating button)
   ```

---

### Step 2: Create GitHub Repository

#### Option A: Via GitHub Website (Easiest)

1. **Go to [GitHub](https://github.com)**
2. **Click the "+" icon** (top right) → "New repository"
3. **Fill in details:**
   - Repository name: `plomberie-pro-website`
   - Description: `Professional plumbing website with Next.js and Sanity CMS`
   - Choose: **Private** (recommended) or Public
   - ❌ Do NOT initialize with README (we have one)
4. **Click "Create repository"**

#### Option B: Via GitHub CLI

```bash
gh repo create plomberie-pro-website --private
```

---

### Step 3: Push Code to GitHub

**In your project folder, run:**

```bash
# 1. Initialize Git (if not already)
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit: Plomberie Pro website with Sanity CMS"

# 4. Add GitHub repository as remote (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/plomberie-pro-website.git

# 5. Create main branch
git branch -M main

# 6. Push to GitHub
git push -u origin main
```

**✅ Your code is now on GitHub!**

---

### Step 4: Set Up Sanity CMS

**Before deploying to Netlify, set up Sanity:**

1. **Install Sanity CLI:**
   ```bash
   npm install -g @sanity/cli
   ```

2. **Login to Sanity:**
   ```bash
   sanity login
   ```
   This opens your browser to authorize.

3. **Initialize Sanity project:**
   ```bash
   cd sanity
   sanity init
   ```
   
   **Select:**
   - Create new project: `Yes`
   - Project name: `Plomberie Pro Blog`
   - Use default dataset: `Yes`
   - Output path: `./`
   - Schema: `Clean project with no predefined schemas`

4. **Get your Project ID:**
   After `sanity init`, copy the **Project ID** shown.

5. **Update environment variables:**
   
   Create `.env.local` in project root:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_actual_project_id_here
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

6. **Update Sanity config files:**
   
   Edit `sanity/sanity.config.ts`:
   ```typescript
   projectId: 'your_actual_project_id_here',  // Replace YOUR_PROJECT_ID
   ```
   
   Edit `sanity/sanity.cli.ts`:
   ```json
   "projectId": "your_actual_project_id_here"
   ```

7. **Deploy Sanity Studio:**
   ```bash
   sanity deploy
   ```
   Choose a subdomain: `plomberie-pro-blog`
   
   **Your studio URL:** `https://plomberie-pro-blog.sanity.studio`

8. **Commit these changes:**
   ```bash
   cd ..
   git add .
   git commit -m "Configure Sanity CMS"
   git push
   ```

---

### Step 5: Deploy to Netlify

#### Option A: Via Netlify Website (Recommended)

1. **Go to [Netlify](https://app.netlify.com)**
2. **Sign up/Login** (you can use GitHub to sign in)
3. **Click "Add new site"** → "Import an existing project"
4. **Click "GitHub"** and authorize Netlify
5. **Select your repository:** `plomberie-pro-website`
6. **Configure build settings:**
   ```
   Branch to deploy: main
   Build command: npm run build
   Publish directory: out
   ```

7. **Add environment variables:**
   Click "Advanced" → "New variable"
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID = your_project_id
   NEXT_PUBLIC_SANITY_DATASET = production
   ```

8. **Click "Deploy site"**

**⏱️ Wait 2-3 minutes...**

**🎉 Your site is live!**

You'll get a URL like: `https://random-name-123.netlify.app`

#### Option B: Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build your site
npm run build

# Deploy
netlify deploy --prod --dir=out
```

---

### Step 6: Configure Custom Domain (Optional)

1. **In Netlify dashboard:**
   - Go to "Domain settings"
   - Click "Add custom domain"
   - Enter your domain: `www.votresite.fr`

2. **Update DNS settings** (at your domain registrar):
   - Add Netlify's DNS records as shown
   - Wait 24-48 hours for DNS propagation

3. **Enable HTTPS:**
   - Netlify provides free SSL automatically
   - Check "HTTPS" section to verify

---

### Step 7: Create Your First Blog Post

1. **Go to Sanity Studio:** `https://plomberie-pro-blog.sanity.studio`

2. **Create categories:**
   - Click "Catégorie" → "Create new"
   - Add: Conseils Plomberie, Urgences, Rénovation, etc.

3. **Create author:**
   - Click "Auteur" → "Create new"
   - Add your name or "Équipe Plomberie Pro"

4. **Create first post:**
   - Click "Article de Blog" → "Create new"
   - Fill in:
     - Title
     - Slug (click "Generate")
     - Category
     - Image
     - Content
     - SEO fields
   - Click "Publish"

5. **Visit your blog:**
   `https://your-site.netlify.app/blog`

**Your post appears immediately!** No redeployment needed! 🎉

---

## 🔄 Updating Your Website

### Update Content (Blog)

**Via Sanity Studio (No code):**
1. Go to Sanity Studio
2. Edit/add blog posts
3. Changes appear instantly on website

### Update Code (Website)

```bash
# Make changes to your code
# Commit and push
git add .
git commit -m "Update homepage design"
git push

# Netlify auto-deploys in 2-3 minutes
```

---

## 🔧 Troubleshooting

### Build Fails on Netlify

**Error:** "Command failed with exit code 1"

**Solution:**
1. Check Node.js version in Netlify:
   - Go to Site settings → Build & deploy → Environment
   - Add: `NODE_VERSION = 18`
2. Clear cache and redeploy

### Blog Posts Not Showing

**Check:**
- ✅ Environment variables set in Netlify
- ✅ Sanity Project ID is correct
- ✅ Posts are published (not draft)
- ✅ Clear browser cache

### Images Not Loading

**Solutions:**
- Verify images uploaded in Sanity
- Check Sanity Project ID in environment variables
- Hard refresh: `Ctrl+Shift+R`

### Sanity Studio Won't Load

**Solutions:**
- Check deployed URL: `https://YOUR-SUBDOMAIN.sanity.studio`
- Run locally: `cd sanity && sanity dev`
- Verify `sanity.config.ts` has correct project ID

---

## 📁 Project Structure on GitHub

```
plomberie-pro-website/
├── .github/              # GitHub Actions (optional)
├── app/
│   ├── blog/            # Blog pages
│   ├── layout.tsx       # Layout
│   ├── page.tsx         # Homepage
│   └── globals.css      # Styles
├── lib/                 # Sanity client
├── sanity/              # CMS schemas
├── public/              # Static files
├── .env.local          # Local environment (NOT in Git)
├── .env.example        # Environment template
├── .gitignore          # Git ignore
├── package.json        # Dependencies
├── next.config.js      # Next.js config
└── README.md           # Documentation
```

---

## 🔐 Security Best Practices

### Environment Variables

**Never commit `.env.local` to GitHub!**

It's already in `.gitignore`, but verify:
```bash
cat .gitignore | grep .env
```

Should show:
```
.env*.local
```

### Sanity Token

For this project, we only read public data, so no token needed.

If you add write operations later:
- Create a token in Sanity dashboard
- Add to Netlify environment variables
- Never commit tokens to Git

---

## 📊 Monitoring & Analytics

### Add Google Analytics

1. **Get your GA4 Measurement ID**
2. **Add to `app/layout.tsx`:**
   ```tsx
   <Script src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`} />
   ```

### Netlify Analytics

- Built-in analytics available in Netlify dashboard
- See visitors, page views, etc.

---

## 🚀 Advanced: Continuous Deployment

### Auto-Deploy on Push

**Already configured!** Every push to `main` triggers:
1. Netlify pulls latest code
2. Runs `npm run build`
3. Deploys to production
4. Usually takes 2-3 minutes

### Deploy Previews

Netlify creates preview deployments for pull requests automatically.

---

## 💰 Costs Summary

| Service | Cost |
|---------|------|
| GitHub | Free (private repos included) |
| Netlify | Free (100GB bandwidth/month) |
| Sanity CMS | Free (unlimited docs, 3 users) |
| **Total** | **$0/month** |

---

## 📱 Quick Commands Reference

```bash
# Local Development
npm install              # Install dependencies
npm run dev              # Run dev server
npm run build            # Build for production

# Git Commands
git status               # Check changes
git add .                # Stage all changes
git commit -m "message"  # Commit with message
git push                 # Push to GitHub

# Sanity Commands
cd sanity
sanity dev               # Run studio locally
sanity deploy            # Deploy studio
sanity manage            # Open project dashboard

# Netlify Commands
netlify dev              # Run locally with Netlify
netlify deploy --prod    # Deploy to production
netlify open             # Open site dashboard
```

---

## ✅ Deployment Checklist

**Before First Deploy:**
- [ ] Update phone number in code
- [ ] Update email address
- [ ] Update physical address
- [ ] Update WhatsApp number
- [ ] Test locally (`npm run dev`)
- [ ] Build successfully (`npm run build`)

**GitHub Setup:**
- [ ] Repository created
- [ ] Code pushed
- [ ] `.env.local` NOT in repository

**Sanity Setup:**
- [ ] Sanity project created
- [ ] Project ID obtained
- [ ] Environment variables configured
- [ ] Studio deployed
- [ ] Categories created
- [ ] Author created
- [ ] First post published

**Netlify Setup:**
- [ ] Site created
- [ ] Connected to GitHub
- [ ] Environment variables added
- [ ] Build successful
- [ ] Site live
- [ ] Blog page working
- [ ] HTTPS enabled

**Optional:**
- [ ] Custom domain connected
- [ ] Google Analytics added
- [ ] Sitemap configured

---

## 🆘 Need Help?

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Sanity Docs](https://www.sanity.io/docs)
- [Netlify Docs](https://docs.netlify.com)

### Common Issues
- Check `SANITY_SETUP.md` for CMS help
- Check Netlify deploy logs for errors
- Verify environment variables are set

---

## 🎉 Congratulations!

Your professional plumbing website is now:
- ✅ Live on the internet
- ✅ Backed up on GitHub
- ✅ Auto-deploying on updates
- ✅ Easy to manage via CMS
- ✅ Ready for customers!

**Share your URL and start getting clients!** 🚀

---

**Questions?** Re-read this guide or check the documentation links above.

**Good luck with your business!** 💪
