# AIO² Backend Setup - Fixed

## Issue Resolution

The npm installation error was due to an incompatible jsonwebtoken version.

### What Was Fixed

**Backend package.json**:
- ✅ Changed `jsonwebtoken@^9.1.2` → `jsonwebtoken@^9.1.0`
- ✅ Changed `mongoose@^8.0.0` → `mongoose@^7.7.0` (for stability)

## Fresh Installation

### Step 1: Clean Install

```bash
cd backend

# Delete node_modules and lock files (if they exist)
rm -rf node_modules package-lock.json
# or on Windows
rmdir /s /q node_modules
del package-lock.json

# Fresh install
npm install
```

### Step 2: Verify Installation

```bash
npm list jsonwebtoken
npm list mongoose
npm list bcryptjs
```

You should see:
- `jsonwebtoken@9.1.0` (or compatible)
- `mongoose@7.7.x`
- `bcryptjs@2.4.3`

### Step 3: Create .env File

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/aio-square
DB_NAME=aio-square

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-key-change-in-production-12345
JWT_EXPIRE=7d

# Security
ENCRYPTION_KEY=your-32-character-encryption-key-here-12
ENCRYPTION_ALGORITHM=aes-256-cbc

# CORS
CORS_ORIGIN=http://localhost:4040

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./uploads

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Step 4: Start Backend

```bash
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 AIO² Backend running on http://localhost:5000
Environment: development
```

## Frontend Setup (Vercel Ready)

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

### Step 2: Start Development

```bash
npm run dev
# Frontend runs on http://localhost:4040
```

### Step 3: Build for Production

```bash
npm run build
# Creates optimized build in dist/
```

## Vercel Deployment Steps

### Step 1: Prepare Repository

```bash
# Ensure all changes are committed
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### Step 2: Connect to Vercel

**Option A: Using Vercel CLI**
```bash
npm install -g vercel
cd frontend
vercel
```

**Option B: Using Vercel Dashboard**
1. Go to https://vercel.com
2. Click "New Project"
3. Select your GitHub repository
4. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Step 3: Set Environment Variables

In Vercel Dashboard:

1. Go to Project Settings → Environment Variables
2. Add these variables:

```
VITE_AUTH0_DOMAIN=gouthamdev.us.auth0.com
VITE_AUTH0_CLIENT_ID=N5QN9jAn8C43RH69OAvBNmeQYhnm6Hxm
VITE_AUTH0_CALLBACK_URL=https://your-vercel-domain.vercel.app/callback
VITE_AUTH0_AUDIENCE=https://aio-square-api.example.com
VITE_API_URL=https://your-backend-api.com/api
VITE_ENV=production
```

### Step 4: Update Auth0 Settings

1. Go to Auth0 Dashboard
2. Applications → Your App → Settings
3. Update these fields:

**Allowed Callback URLs**:
```
https://your-vercel-domain.vercel.app/callback
```

**Allowed Web Origins**:
```
https://your-vercel-domain.vercel.app
```

**Allowed Logout URLs**:
```
https://your-vercel-domain.vercel.app
```

### Step 5: Deploy

Click "Deploy" in Vercel Dashboard or run:
```bash
vercel --prod
```

## Testing Deployment

After deployment:

1. **Visit your Vercel domain**
2. **Test Auth0 login**
   - Click "Log In"
   - Enter credentials
   - Should redirect to dashboard
3. **Check browser console** for errors
4. **Verify environment variables** are loaded

## Troubleshooting

### Auth0 Login Shows Error

1. Check Vercel domain matches Auth0 callback URL
2. Check browser console for specific error
3. Verify Auth0 credentials in `.env`

### Build Fails on Vercel

1. Check build logs in Vercel Dashboard
2. Ensure `npm run build` works locally
3. Check for TypeScript errors: `npm run type-check`

### API Calls Failing

1. Check `VITE_API_URL` in Vercel environment variables
2. Verify backend is running
3. Check CORS configuration on backend
4. Test API directly: `curl https://your-api.com/api/health`

## Local vs Production Ports

| Environment | Frontend | Backend | Callback URL |
|-----------|----------|---------|--------------|
| Local | 4040 | 5000 | http://localhost:4040/callback |
| Vercel | HTTPS | Your API | https://yourapp.vercel.app/callback |

## Next Steps

1. ✅ Fix backend npm install error (DONE)
2. ✅ Prepare Vercel configuration (DONE)
3. → Install dependencies: `npm install` in both folders
4. → Start development: `npm run dev`
5. → Deploy to Vercel: Follow steps above
6. → Monitor: Check Vercel Dashboard for issues

---

**Ready to proceed!** Run `npm install` in both backend and frontend directories.
