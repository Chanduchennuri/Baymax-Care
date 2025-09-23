# 🚀 Deploy BaymaxCare to Vercel

## Method 1: GitHub + Vercel Dashboard (Recommended)

### Step 1: Push to GitHub
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - BaymaxCare app"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/baymaxcare.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel
1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with GitHub
3. **Click "New Project"**
4. **Import your repository**
5. **Configure settings:**
   - Framework: Next.js (auto-detected)
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

### Step 3: Add Environment Variables
In Vercel Dashboard → Project Settings → Environment Variables:

```env
NEXT_PUBLIC_APP_NAME=BaymaxCare
NEXT_PUBLIC_APP_VERSION=1.0.0
# Add your API keys here
OPENAI_API_KEY=sk-your-key-here
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-maps-key
GEMINI_API_KEY=your-gemini-api-key-here
```

### Step 4: Deploy
- Click **"Deploy"**
- Wait for build to complete
- Get your live URL!

## Method 2: Vercel CLI

### Install Vercel CLI
```bash
npm install -g vercel
```

### Login and Deploy
```bash
# Login to Vercel
vercel login

# Deploy from project directory
vercel

# Follow prompts:
# - Link to existing project or create new
# - Set up project settings
# - Deploy
```

### Add Environment Variables via CLI
```bash
vercel env add GEMINI_API_KEY
vercel env add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
# etc.
```

## Method 3: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/baymaxcare)

## 🔧 Pre-Deployment Checklist

### ✅ Files Ready
- [x] `package.json` with correct dependencies
- [x] `next.config.js` configured
- [x] `tailwind.config.js` set up
- [x] `vercel.json` deployment config
- [x] All components working locally

### ✅ Environment Variables
- [ ] API keys added to Vercel
- [ ] Production URLs configured
- [ ] Database connections set up

### ✅ Testing
- [ ] App runs locally (`npm run dev`)
- [ ] Build succeeds (`npm run build`)
- [ ] All pages load correctly
- [ ] No console errors

## 🎯 Production Optimizations

### Performance
- Images optimized with Next.js Image component
- CSS purged in production
- Static assets served from CDN
- Automatic code splitting

### Security
- HTTPS enforced by default
- Environment variables secured
- No sensitive data in client-side code
- CSP headers configured

## 📊 Post-Deployment

### Monitor Performance
- Check Vercel Analytics
- Monitor Core Web Vitals
- Track error rates
- Monitor API usage

### Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records
4. Enable SSL

## 🆘 Troubleshooting

### Common Issues

**Build Failures:**
```bash
# Check Node.js version (18+ required)
node --version

# Clear cache and rebuild
npm cache clean --force
rm -rf node_modules .next
npm install
npm run build
```

**Environment Variables Not Working:**
- Ensure variables start with `NEXT_PUBLIC_` for client-side
- Check variable names match exactly
- Redeploy after adding new variables

**Import Errors:**
- Verify all import paths are correct
- Check component exports
- Ensure all dependencies installed

### Support
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- Check build logs in Vercel dashboard

## 🎉 Success!

Once deployed, your BaymaxCare app will be available at:
- **Vercel URL**: `https://your-project.vercel.app`
- **Custom Domain**: `https://yourdomain.com` (if configured)

The app includes:
- ✅ AI Health Chat
- ✅ Emergency Response
- ✅ Ayurvedic Wellness
- ✅ Diagnosis Interface
- ✅ Prescription Management
- ✅ Health News
- ✅ Payment Integration
- ✅ Responsive Design
- ✅ Modern UI/UX
