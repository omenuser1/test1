# Justifly Homepage - Deployment Guide

## 🚀 Quick Deploy to Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications.

### Method 1: GitHub Integration (Easiest)

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit: Justifly homepage"
git push origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 🌐 Deploy to Netlify

### Method 1: GitHub Integration

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Choose your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

### Method 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

## 🐳 Deploy with Docker

Create a `Dockerfile` in the project root:

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t justifly .
docker run -p 3000:3000 justifly
```

## ☁️ Deploy to AWS Amplify

1. Push your code to GitHub
2. Go to AWS Amplify Console
3. Connect your repository
4. Build settings (auto-detected for Next.js):
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

## 🔧 Environment Variables

If you add any environment variables in the future, create a `.env.local` file:

```bash
# Example
NEXT_PUBLIC_API_URL=https://api.justifly.com
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

Remember to add these to your deployment platform's environment variables section.

## 📊 Performance Optimization

Before deploying, ensure:

1. ✅ Build completes without errors
2. ✅ TypeScript checks pass
3. ✅ All images are optimized
4. ✅ No console errors in production build

Test your build locally:
```bash
npm run build
npm start
```

## 🔒 Security Checklist

- [ ] No sensitive data in client-side code
- [ ] Environment variables properly configured
- [ ] HTTPS enabled on production domain
- [ ] CSP headers configured (if needed)
- [ ] CORS properly configured (if needed)

## 📈 Post-Deployment

### Add Analytics (Optional)

1. **Google Analytics**: Add to `layout.tsx`
2. **Vercel Analytics**: Auto-enabled on Vercel
3. **Plausible/Fathom**: Privacy-friendly alternatives

### Add Monitoring (Optional)

1. **Sentry**: For error tracking
2. **LogRocket**: For session replay
3. **Vercel Analytics**: For performance monitoring

### Domain Setup

1. Purchase domain from your preferred registrar
2. Add custom domain in your deployment platform
3. Configure DNS records:
   - Add A record or CNAME as instructed
   - Wait for DNS propagation (up to 48 hours)

### SSL Certificate

All recommended platforms (Vercel, Netlify) provide free SSL certificates automatically.

## 🧪 Testing Before Deployment

```bash
# Run type checking
npx tsc --noEmit

# Run linting
npm run lint

# Run build
npm run build

# Test production build locally
npm start
```

## 🎯 Deployment Best Practices

1. **Branch Protection**: Deploy from `main` branch only
2. **Preview Deployments**: Use preview URLs for testing
3. **Environment Separation**: Use different environments for staging/production
4. **Monitoring**: Set up uptime monitoring
5. **Backups**: Keep Git history clean and organized

## 📝 Custom Domain Example

After deployment, your site will be available at:
- Vercel: `justifly.vercel.app`
- Netlify: `justifly.netlify.app`

Connect custom domain:
- `www.justifly.com`
- `justifly.com`

## 🆘 Troubleshooting

### Build Fails

1. Check Node.js version (should be 18+)
2. Clear cache: `rm -rf .next node_modules`
3. Reinstall: `npm install`
4. Try build again: `npm run build`

### Slow Performance

1. Enable CDN (auto-enabled on Vercel/Netlify)
2. Check image optimization
3. Review bundle size
4. Enable compression

### Animations Not Working

1. Check browser compatibility
2. Ensure JavaScript is enabled
3. Check for console errors
4. Verify Framer Motion is installed

## ✅ Deployment Checklist

- [ ] Code pushed to Git
- [ ] Build succeeds locally
- [ ] No TypeScript errors
- [ ] No console warnings
- [ ] All links work
- [ ] Responsive on mobile
- [ ] Animations smooth
- [ ] Loading states working
- [ ] 404 page accessible
- [ ] Favicon displays correctly
- [ ] Meta tags configured
- [ ] Performance tested

---

Your Justifly homepage is now ready to deploy! 🎉

For support, refer to the platform-specific documentation:
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
