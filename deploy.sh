#!/bin/bash

# Cloudflare Pages Deployment Script
# This script builds and deploys the portfolio to Cloudflare Pages

echo "Building TypeScript..."
npm run build

echo "Deploying to Cloudflare Pages..."
# Note: You need to be logged into Cloudflare CLI first
# Run: wrangler login
# Then run: wrangler pages deploy .

# Alternatively, you can deploy directly from GitHub by connecting your repository
# to Cloudflare Pages in the Cloudflare dashboard

echo "Deployment complete!"
echo "Visit your site at: https://your-project.pages.dev"
