# Render Deployment Guide

## Backend Deployment Fix

### Issue
Render doesn't install `devDependencies` in production, so `ts-node` is not available. The app needs to be built first, then run from compiled JavaScript.

### Solution Applied

1. **Updated `package.json` scripts**:
   - `build`: Compiles TypeScript to JavaScript in `dist/`
   - `start`: Runs compiled JavaScript from `dist/index.js`
   - `start:prod`: Builds then starts (one command for Render)

2. **Moved TypeScript and type definitions to `dependencies`**:
   - Render needs these to compile the TypeScript code during build
   - Includes: `typescript`, `@types/express`, `@types/node`, etc.

3. **Created `render.yaml`** for infrastructure-as-code deployment

4. **Fixed environment files**: Uncommented `MONGODB_URI`

## Deployment Steps for Render

### Option 1: Using render.yaml (Recommended)

1. **Commit and push**:
   ```bash
   git add .
   git commit -m "Fix Render deployment: move TypeScript types to dependencies"
   git push
   ```
   
   ⚠️ **Important**: Make sure `package-lock.json` is committed. Render uses it for faster, reproducible builds with `npm ci`.

2. **Create Render Blueprint**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Blueprint"
   - Connect your GitHub repository
   - Render will detect `render.yaml` and create services automatically

3. **Set MongoDB URI**:
   - After service creation, go to Environment
   - Set `MONGODB_URI` to your MongoDB connection string (MongoDB Atlas or Render MongoDB)

### Option 2: Manual Setup

1. **Create Web Service**:
   - Go to Render Dashboard
   - Click "New +" → "Web Service"
   - Connect repository: `goutham-kishore-k/AIO`
   - Root directory: `backend`
   - Build Command: `npm ci && npm run build`
   - Start Command: `npm run start`

2. **Environment Variables** (add in Render dashboard):
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=<your-mongodb-connection-string>
   JWT_SECRET=<generate-secure-random-string>
   JWT_EXPIRE=7d
   ENCRYPTION_KEY=<generate-32-char-random-string>
   ENCRYPTION_ALGORITHM=aes-256-cbc
   CORS_ORIGIN=https://aio.gouthamkishore.dev
   AUTH0_DOMAIN=gouthamdev.us.auth0.com
   AUTH0_AUDIENCE=https://gouthamdev.us.auth0.com/api/v2/
   DB_NAME=aio-square
   MAX_FILE_SIZE=10485760
   UPLOAD_DIR=./uploads
   ```

## MongoDB Setup

### Using MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Add Render IPs to Network Access (or allow all: `0.0.0.0/0`)
5. Paste connection string as `MONGODB_URI` in Render

### Using Render PostgreSQL
If you prefer PostgreSQL instead:
1. Add a PostgreSQL database in Render
2. Update backend code to use PostgreSQL instead of MongoDB

## Security Notes

⚠️ **Generate secure secrets**:
```bash
# Generate JWT_SECRET (32+ characters)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate ENCRYPTION_KEY (32 characters)
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
```

## Verify Deployment

After deployment, test:
1. Health check: `https://your-render-url.onrender.com/api/health`
2. Update frontend `.env.production`:
   ```
   VITE_BACKEND_URL=https://your-render-url.onrender.com
   VITE_API_URL=https://your-render-url.onrender.com/api
   ```
3. Redeploy frontend on Vercel

## Troubleshooting

### Build fails
- Check Render build logs
- Ensure `tsconfig.json` is correct
- Verify all dependencies in `package.json`

### App crashes on start
- Check Render logs
- Verify `MONGODB_URI` is set correctly
- Ensure `NODE_ENV=production`

### CORS errors
- Verify `CORS_ORIGIN` matches your frontend URL exactly
- Check frontend is using correct backend URL
