# Kraftworks Deployment Guide

## Prerequisites

1. **GitHub Account**: Sign up at https://github.com (free)
2. **Railway Account**: Sign up at https://railway.app (free tier available)

## Step 1: Push to GitHub

### Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `kraftworks`
3. Description: "Premium web development agency website"
4. Keep it Public or Private (your choice)
5. **DO NOT** initialize with README (we already have code)
6. Click "Create repository"

### Push Your Code

GitHub will show you commands. Use these instead:

```bash
cd ~/kraftworks
git remote add origin https://github.com/YOUR_USERNAME/kraftworks.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 2: Deploy to Railway

### Connect GitHub to Railway

1. Go to https://railway.app
2. Click "Start a New Project"
3. Select "Deploy from GitHub repo"
4. Authorize Railway to access your GitHub
5. Select the `kraftworks` repository
6. Railway will automatically detect it's a Node.js project

### Configure Deployment

Railway should auto-detect everything from `railway.json`, but verify:

- **Build Command**: `npm run build`
- **Start Command**: `npm run preview`
- **Root Directory**: `frontend`

### Set Root Directory (Important!)

1. In Railway project settings
2. Go to "Settings" tab
3. Find "Root Directory"
4. Set it to: `frontend`
5. Save changes

### Deploy

1. Railway will automatically start deploying
2. Wait 2-3 minutes for build to complete
3. Railway will give you a URL like: `kraftworks-production.up.railway.app`
4. Click the URL to see your live site!

## Step 3: Custom Domain (Optional)

In Railway project settings:
1. Go to "Settings" > "Domains"
2. Click "Add Domain"
3. Enter your custom domain (e.g., kraftworks.com)
4. Follow DNS configuration instructions

## Troubleshooting

### Build fails?
- Check that Root Directory is set to `frontend`
- Verify `railway.json` exists in frontend folder

### Site doesn't load?
- Check Railway logs for errors
- Verify Start Command is `npm run preview`

### Need to update the site?
```bash
cd ~/kraftworks
# Make your changes
git add -A
git commit -m "Update site"
git push
```
Railway will automatically redeploy!

---

Your Kraftworks site will be live at the Railway URL. Share it with clients! 🚀
