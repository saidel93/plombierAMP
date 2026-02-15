# 🎨 Sanity CMS Setup Guide

This guide will help you set up Sanity CMS to manage your blog content.

## 📋 What is Sanity?

Sanity is a headless CMS (Content Management System) that provides:
- ✅ Easy-to-use admin interface for managing blog posts
- ✅ Rich text editor
- ✅ Image uploads
- ✅ Categories and authors management
- ✅ Real-time content updates
- ✅ Free tier (perfect for small businesses)

---

## 🚀 Setup Instructions

### Step 1: Install Sanity CLI

```bash
npm install -g @sanity/cli
```

### Step 2: Create Sanity Project

```bash
# Login to Sanity (creates free account if you don't have one)
sanity login

# Initialize Sanity in the sanity folder
cd sanity
sanity init
```

**During setup, choose:**
- Create new project: `Yes`
- Project name: `Plomberie Pro Blog`
- Use default dataset: `Yes`
- Output path: `./` (current directory)
- Select schema: `Clean project with no predefined schemas`

### Step 3: Get Your Project ID

After running `sanity init`, you'll see your **Project ID**. Copy it!

### Step 4: Configure Environment Variables

Create `.env.local` in the root folder:

```bash
# In project root (not in sanity folder)
cd ..
cp .env.example .env.local
```

Edit `.env.local` and add your Project ID:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xyz  # Your actual project ID
NEXT_PUBLIC_SANITY_DATASET=production
```

### Step 5: Update Sanity Config Files

Update `sanity/sanity.config.ts` and `sanity/sanity.cli.ts` with your Project ID:

```typescript
// Replace YOUR_PROJECT_ID with your actual ID
projectId: 'abc123xyz',  // Your project ID here
```

### Step 6: Install Additional Dependencies

```bash
# In project root
npm install @portabletext/react @sanity/vision sanity
```

### Step 7: Deploy Sanity Studio

```bash
cd sanity
sanity deploy
```

Choose a subdomain (e.g., `plomberie-pro-blog`). Your studio will be at:
`https://plomberie-pro-blog.sanity.studio`

---

## ✍️ Creating Your First Blog Post

### Step 1: Access Sanity Studio

Go to: `https://YOUR-SUBDOMAIN.sanity.studio`

Or run locally:
```bash
cd sanity
sanity dev
```
Then open: `http://localhost:3333`

### Step 2: Create Categories First

1. Click "Catégorie" in the sidebar
2. Click "Create new Catégorie"
3. Add categories like:
   - **Conseils Plomberie** (color: teal)
   - **Urgences Plomberie** (color: red)
   - **Rénovation Salle de Bain** (color: gold)
   - **Entretien Maison** (color: blue)
   - **Économies d'Eau** (color: green)

### Step 3: Create an Author

1. Click "Auteur" in sidebar
2. Click "Create new Auteur"
3. Fill in:
   - Name: Your name or "Équipe Plomberie Pro"
   - Upload a photo (optional)
   - Add bio (optional)

### Step 4: Create Your First Post

1. Click "Article de Blog" in sidebar
2. Click "Create new Article de Blog"
3. Fill in all fields:

**Essential fields:**
- **Titre**: Your blog post title
- **Slug**: Click "Generate" (creates URL-friendly version)
- **Catégorie**: Select from dropdown
- **Date de publication**: Choose date
- **Image principale**: Upload image
- **Extrait**: Short summary (150-200 chars)
- **Contenu**: Write your article (rich text editor)
- **Temps de lecture**: Estimate in minutes

**SEO fields:**
- **Meta Titre**: SEO title (60 chars max)
- **Meta Description**: SEO description (155 chars max)

**Optional:**
- **Article mis en avant**: Check this to feature on homepage
- **Auteur**: Select author

5. Click **Publish** when done!

---

## 📝 Content Editor Tips

### Rich Text Formatting

The content editor supports:
- **Headers**: H2, H3, H4 for structure
- **Bold** and *Italic* text
- Bullet lists and numbered lists
- Links to external sites
- Images (upload inline)
- Blockquotes for callouts
- Code snippets

### SEO Best Practices

**Title:**
- Keep under 60 characters
- Include main keyword
- Make it compelling

**Meta Description:**
- Keep under 155 characters
- Summarize the article
- Include a call-to-action

**Excerpt:**
- 150-200 characters
- Engaging summary
- Entice readers to click

### Image Guidelines

**Main Image:**
- Recommended size: 1200x630px
- Format: JPG or PNG
- Keep under 500KB
- Add alt text for SEO

**Inline Images:**
- Recommended width: 800-1200px
- Add captions when helpful
- Optimize before uploading

---

## 🎯 Publishing Workflow

### Draft → Review → Publish

1. **Create Draft**: Write your article
2. **Preview**: Use the "Open preview" button
3. **Review**: Check formatting, images, links
4. **SEO Check**: Verify meta title/description
5. **Publish**: Click "Publish" when ready

### Update Existing Post

1. Find post in Sanity Studio
2. Make changes
3. Click "Publish" to update

Changes appear on website within seconds!

---

## 🔧 Common Tasks

### Feature a Post on Homepage

1. Open the post in Sanity
2. Scroll to "Article mis en avant"
3. Check the box
4. Publish

### Change Post Category

1. Open post
2. Select different category from dropdown
3. Publish

### Schedule Posts

1. Set "Date de publication" to future date
2. Publish
3. Post will appear automatically on that date

### Unpublish a Post

1. Open post
2. Click the ⋮ menu (top right)
3. Select "Unpublish"

---

## 🎨 Customizing Sanity Studio

### Change Studio Title

Edit `sanity/sanity.config.ts`:
```typescript
title: 'Your Custom Title',
```

### Add Custom Fields

Edit `sanity/schemas/post.ts` to add new fields.

### Change Color Scheme

Add this to `sanity/sanity.config.ts`:
```typescript
theme: {
  // Your custom colors
}
```

---

## 🐛 Troubleshooting

### "Project ID not found"

**Solution:** Make sure `.env.local` has correct project ID:
```bash
cat .env.local  # Check the file
```

### Blog posts not showing

**Checklist:**
- ✓ Posts are published (not draft)
- ✓ Date is not in future
- ✓ `.env.local` is configured
- ✓ Restart dev server: `npm run dev`

### Images not loading

**Solution:**
- Check image was uploaded in Sanity
- Verify image URL builder is working
- Check browser console for errors

### Changes not appearing

**Solution:**
1. Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. Clear browser cache
3. Check if post is published
4. Wait 10-30 seconds for cache to clear

---

## 📊 Content Strategy Tips

### Blog Post Ideas

**Conseils Plomberie:**
- Top 10 conseils d'entretien
- Erreurs courantes à éviter
- Quand appeler un professionnel

**Urgences:**
- Que faire en cas de fuite
- Gestes d'urgence avant le plombier
- Numéros d'urgence utiles

**Rénovation:**
- Tendances salle de bain 2024
- Budget rénovation
- Étapes d'un projet réussi

**Entretien:**
- Calendrier d'entretien annuel
- Produits recommandés
- Astuces de saison

**Économies:**
- Réduire facture d'eau
- Équipements économiques
- Aides et subventions

### Publishing Schedule

**Recommended:**
- 1 new post per week
- Mix different categories
- Update old posts quarterly
- Feature 1 post per month

---

## 🔐 Security & Permissions

### Who Can Access?

- **You**: Full admin access
- **Team members**: Invite via Sanity dashboard
- **Public**: Read-only (your website)

### Add Team Members

1. Go to [sanity.io/manage](https://sanity.io/manage)
2. Select your project
3. Go to "Members"
4. Click "Invite member"
5. Enter email and set permissions

---

## 💰 Sanity Pricing

**Free Tier (Included):**
- ✅ Unlimited documents
- ✅ 3 users
- ✅ 1GB bandwidth/month
- ✅ Perfect for small business blog

**Growth Plan ($99/month):**
- Higher bandwidth
- More users
- Priority support

For a blog, free tier is usually sufficient!

---

## 📚 Resources

- **Sanity Docs**: [sanity.io/docs](https://www.sanity.io/docs)
- **Tutorials**: [sanity.io/guides](https://www.sanity.io/guides)
- **Community**: [slack.sanity.io](https://slack.sanity.io)

---

## ✅ Quick Checklist

Before launching:

- [ ] Sanity project created
- [ ] Environment variables configured
- [ ] Categories created
- [ ] Author created
- [ ] At least 3 blog posts published
- [ ] SEO fields filled for all posts
- [ ] Images optimized and uploaded
- [ ] Featured post selected
- [ ] Tested on website
- [ ] Studio deployed

---

**🎉 You're Ready to Blog!**

Start creating amazing content for your plumbing business! 📝
