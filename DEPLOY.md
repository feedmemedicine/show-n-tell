# Deploy Show n Tell

## Quick start (Vercel – recommended)

### Step 1: Push to GitHub

1. Create a new repo at [github.com/new](https://github.com/new)
2. In your project folder, run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (use GitHub)
2. Click **Add New** → **Project**
3. Import your GitHub repo
4. Vercel detects Vite automatically. Click **Deploy**
5. After ~1 minute, you'll get a URL like `show-n-tell.vercel.app`

### Step 3: Done

Your site is live. Any push to `main` will auto-deploy.

---

## Alternative: Netlify

1. Go to [netlify.com](https://netlify.com) and sign up
2. **Add new site** → **Import from Git** → connect GitHub
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

---

## Local preview before deploy

```bash
npm run build
npm run preview
```

Then open the URL shown (usually http://localhost:4173).
