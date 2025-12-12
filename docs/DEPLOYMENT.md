# Vercel Deployment Guide for AIO²

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account (free at https://vercel.com)
- GitHub repository connected to Vercel

### Step 1: Prepare Frontend for Vercel

The project is already configured with:
- ✅ `vite.config.ts` - Optimized for Vercel
- ✅ `vercel.json` - Vercel configuration
- ✅ Environment variables support

### Step 2: Set Environment Variables in Vercel

1. Go to Vercel Dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add the following variables:

```
VITE_AUTH0_DOMAIN=gouthamdev.us.auth0.com
VITE_AUTH0_CLIENT_ID=N5QN9jAn8C43RH69OAvBNmeQYhnm6Hxm
VITE_AUTH0_CALLBACK_URL=https://your-vercel-domain.vercel.app/callback
VITE_AUTH0_AUDIENCE=https://aio-square-api.example.com
VITE_API_URL=https://your-backend-api.com/api
VITE_ENV=production
```

**Important**: Update `VITE_AUTH0_CALLBACK_URL` and `VITE_API_URL` with your actual domains after deployment.

### Step 3: Update Auth0 Settings

After getting your Vercel deployment URL:

1. Go to Auth0 Dashboard
2. Navigate to Applications → Your App → Settings
3. Update **Allowed Callback URLs**:
   ```
   https://your-vercel-domain.vercel.app/callback
   ```
4. Update **Allowed Web Origins**:
   ```
   https://your-vercel-domain.vercel.app
   ```
5. Update **Allowed Logout URLs**:
   ```
   https://your-vercel-domain.vercel.app
   ```

### Step 4: Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend
cd frontend

# Deploy
vercel
```

**Option B: Using GitHub**
1. Push code to GitHub
2. Go to Vercel Dashboard
3. Click "New Project"
4. Select your GitHub repository
5. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Click "Deploy"

### Step 5: Verify Deployment

After deployment:
1. Visit your Vercel domain
2. Test Auth0 login
3. Verify all pages load correctly
4. Check browser console for errors

## Backend Deployment (Optional - Vercel Functions)

If deploying backend to Vercel:

### Prerequisites
- Vercel account
- Node.js runtime

### Step 1: Prepare Backend

Convert Express app to Vercel function:

```typescript
// src/api/index.ts
import app from '../index'

export default app
```

### Step 2: Create api/index.ts

```typescript
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' })
})

// Your routes here
// app.use('/api/auth', authRoutes)

export default app
```

### Step 3: Update vercel.json

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/index.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "api/index.ts"
    }
  ]
}
```

### Step 4: Deploy Backend

```bash
cd backend
vercel
```

## Alternative: Deploy Backend to Heroku/Railway

For a traditional backend server, use:
- [Heroku](https://heroku.com) - Free tier available
- [Railway](https://railway.app) - Modern alternative
- [Render](https://render.com) - Good free tier
- [DigitalOcean App Platform](https://www.digitalocean.com/app-platform)

### Heroku Example

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create aio-square-backend

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

## Frontend Environment Variables for Production

Your frontend is configured to work with environment variables. After deploying:

1. **Update `.env.local`** for local testing:
```bash
VITE_AUTH0_CALLBACK_URL=http://localhost:4040/callback
VITE_API_URL=http://localhost:5000/api
```

2. **Update Vercel Environment Variables** for production:
```bash
VITE_AUTH0_CALLBACK_URL=https://yourdomain.vercel.app/callback
VITE_API_URL=https://backend.yourdomain.com/api
```

## Monitoring & Logs

### Vercel
1. Go to Vercel Dashboard
2. Select your project
3. Click on a deployment
4. View **Logs** tab
5. Check **Functions** for serverless logs

### Local Testing Before Deploy

```bash
cd frontend

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Common Issues

### Issue: Auth0 Callback URL Mismatch
**Solution**: Ensure your Vercel deployment URL matches Auth0 settings exactly (including https://)

### Issue: API Requests Failing
**Solution**: 
1. Check `VITE_API_URL` is correct
2. Ensure backend CORS allows your Vercel domain
3. Test API directly: `curl https://your-backend.com/api/health`

### Issue: Environment Variables Not Loading
**Solution**:
1. Rebuild after adding environment variables
2. Variables must start with `VITE_` for Vite
3. Clear browser cache and rebuild

## Performance Tips

1. **Enable Caching**: Vercel automatically caches static assets
2. **Optimize Images**: Use next-gen formats where possible
3. **Code Splitting**: Vite handles this automatically
4. **Monitor**: Use Vercel Analytics to monitor performance

## Production Checklist

- [ ] Auth0 environment variables set in Vercel
- [ ] Auth0 callback URLs updated
- [ ] Backend API URL configured
- [ ] CORS properly configured on backend
- [ ] Database connection working
- [ ] SSL certificate (automatic with Vercel)
- [ ] Domain configured (optional custom domain)
- [ ] Monitoring/logging enabled
- [ ] Backup strategy for database

## Custom Domain

To use a custom domain with Vercel:

1. Go to Vercel Project Settings
2. Click **Domains**
3. Add your domain
4. Update DNS records as per Vercel instructions
5. Update Auth0 URLs with your custom domain

## Rollback

To rollback to a previous deployment:

1. Go to Vercel Dashboard
2. Select your project
3. Click on previous deployment
4. Click **Rollback** (if available)
5. Or redeploy a specific commit from GitHub

---

**Deployment Ready!** 🚀 Your AIO² frontend is ready for production deployment on Vercel.
