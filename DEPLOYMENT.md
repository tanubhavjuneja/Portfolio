# Cloudflare Pages Deployment Guide

This guide will help you deploy your portfolio website to Cloudflare Pages.

## Prerequisites

1. **Cloudflare Account**: Sign up at [cloudflare.com](https://cloudflare.com) if you don't have one
2. **Git Repository**: Your portfolio code should be in a Git repository (GitHub, GitLab, or Bitbucket)
3. **Wrangler CLI**: Optional, but useful for command-line deployments

## Method 1: Dashboard Deployment (Recommended)

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Push your code to the repository:
   ```bash
   git remote add origin https://github.com/yourusername/portfolio.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Connect to Cloudflare Pages

1. Log in to your Cloudflare dashboard
2. Go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**
3. Select your GitHub repository
4. Configure the build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `/`
   - **Root directory**: `/` (if your project is at the repo root)

### Step 3: Deploy

1. Click **Save and Deploy**
2. Cloudflare will automatically build and deploy your site
3. Your site will be available at `https://your-project.pages.dev`

## Method 2: Wrangler CLI Deployment

### Step 1: Install Wrangler

```bash
npm install -g wrangler
```

### Step 2: Login to Cloudflare

```bash
wrangler login
```

### Step 3: Deploy

```bash
npm run build
wrangler pages deploy .
```

## Method 3: GitHub Actions (Automated)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: portfolio
          directory: .
          gitHubToken: ${{ secrets.GITHUB_TOKEN }}
```

## Custom Domain Setup

1. In Cloudflare dashboard, go to your Pages project
2. Click **Custom domains**
3. Add your custom domain (e.g., `portfolio.yourdomain.com`)
4. Follow the DNS verification steps

## Environment Variables

If you need environment variables, add them in:
- Cloudflare Dashboard > Your Pages project > Settings > Environment variables

## Troubleshooting

### Build Fails
- Check that `npm run build` works locally
- Ensure all dependencies are in `package.json`
- Check TypeScript compilation errors

### Site Not Updating
- Check the deployment logs in Cloudflare dashboard
- Clear cache: Settings > Purge cache

### Custom Domain Issues
- Ensure DNS is properly configured
- Wait up to 24 hours for DNS propagation
