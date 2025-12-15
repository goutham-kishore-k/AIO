# Vercel 404 Fix - Deployment Checklist

## Changes Made

### 1. Frontend Vercel Configuration (`frontend/vercel.json`)
- Replaced `routes` with `rewrites` to avoid conflict
- Added explicit rewrites for all SPA routes: `/callback`, `/dashboard`, `/profile`, `/workspace`, `/personal`
- Catch-all rewrite `/(.*) → /index.html` for client-side routing

### 2. SPA Fallback (`frontend/public/_redirects`)
- Added `/* /index.html 200` for additional fallback support

### 3. Vite Build Configuration (`frontend/vite.config.ts`)
- Explicitly set `publicDir: 'public'` to ensure public files are copied
- Added `emptyOutDir: true` for clean builds

### 4. Production Environment Variables
**Frontend** (`.env.production`):
- `VITE_API_URL=https://aio.gouthamkishore.dev/api`
- `VITE_AUTH0_CALLBACK_URL=https://aio.gouthamkishore.dev/callback`

**Backend** (`.env.production`):
- `CORS_ORIGIN=https://aio.gouthamkishore.dev`

## Required Actions Before Deployment

### ⚠️ CRITICAL: Auth0 Configuration
You MUST add the production callback URL to your Auth0 application:

1. Go to [Auth0 Dashboard](https://manage.auth0.com)
2. Navigate to Applications → Your App (N5QN9jAn8C43RH69OAvBNmeQYhnm6Hxm)
3. Add these to **Allowed Callback URLs**:
   ```
   https://aio.gouthamkishore.dev/callback
   ```
4. Add these to **Allowed Logout URLs**:
   ```
   https://aio.gouthamkishore.dev
   ```
5. Add these to **Allowed Web Origins**:
   ```
   https://aio.gouthamkishore.dev
   ```
6. Save changes

### Deploy Steps

1. **Commit and push changes**:
   ```bash
   git add .
   git commit -m "Fix Vercel SPA routing and production env config"
   git push
   ```

2. **Redeploy on Vercel**:
   - Vercel should auto-deploy on push
   - Or manually trigger via Vercel dashboard

3. **Set Vercel Environment Variables** (if not already set):
   - Go to Vercel dashboard → Project Settings → Environment Variables
   - Add all `VITE_*` variables from `.env.production`
   - Set for "Production" environment

## Testing Checklist

After deployment:
- [ ] Root URL loads (`https://aio.gouthamkishore.dev`)
- [ ] Login redirects to Auth0
- [ ] Auth0 callback redirects to `/dashboard` (not 404)
- [ ] Direct navigation to `/profile`, `/workspace`, `/personal` works
- [ ] Browser refresh on any route doesn't show 404

## Troubleshooting

If still getting 404 after login:
1. Check browser console for errors
2. Verify Auth0 callback URLs are saved
3. Check Vercel build logs for any errors
4. Ensure `.env.production` is being used (check Vercel env vars)
5. Clear browser cache and try again
