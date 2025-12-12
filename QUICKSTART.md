# AIO² Quick Start Guide

## Your Auth0 Configuration ✅

Your Auth0 credentials have been configured:

```
Domain: gouthamdev.us.auth0.com
Client ID: N5QN9jAn8C43RH69OAvBNmeQYhnm6Hxm
Callback URL: http://localhost:4040/callback
```

## Starting the Application

### Terminal 1: Start Backend
```bash
cd backend
npm install        # First time only
npm run dev
# Backend running on http://localhost:5000
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm install        # First time only
npm run dev
# Frontend running on http://localhost:4040
```

## Access the Application

Open your browser and navigate to:
```
http://localhost:4040
```

## Features Available

### Public Pages
- **Home** (`/`) - Landing page with login/signup buttons
- **Callback** (`/callback`) - Auth0 handles this automatically

### Protected Pages (After Login)
- **Dashboard** (`/dashboard`) - Main user dashboard
- **Profile** (`/profile`) - User profile with Auth0 info
- **Workspace** (`/workspace`) - Workspace buddy features
- **Personal** (`/personal`) - Personal buddy features

## Auth0 Features

### Login Options
1. **Email/Password** - Standard login
2. **Social Login** - If configured in Auth0 (Google, GitHub, etc.)

### User Profile
After login, your profile displays:
- Name
- Email
- Email verification status
- Profile picture
- User metadata

## Project Structure

```
AIO/
├── backend/              # Express.js API server
│   ├── src/
│   │   ├── api/         # Routes
│   │   ├── models/      # Database models
│   │   ├── services/    # Business logic
│   │   └── security/    # Auth & encryption
│   └── package.json
│
├── frontend/            # React + Vite application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API & Auth services
│   │   ├── styles/      # CSS files
│   │   ├── App.tsx      # Main app component
│   │   └── main.tsx     # Entry point
│   ├── .env.local       # Local environment variables (not in git)
│   └── package.json
│
└── docs/
    ├── AUTHENTICATION.md  # JWT auth documentation
    └── AUTH0_SETUP.md     # Auth0 setup guide
```

## Environment Variables

Frontend `.env.local` (already configured):
```
VITE_AUTH0_DOMAIN=gouthamdev.us.auth0.com
VITE_AUTH0_CLIENT_ID=N5QN9jAn8C43RH69OAvBNmeQYhnm6Hxm
VITE_AUTH0_CALLBACK_URL=http://localhost:4040/callback
```

Backend `.env` (create from `.env.example`):
```bash
cd backend
cp .env.example .env
# Edit with your MongoDB and other settings
```

## Common Tasks

### Install Dependencies
```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### Build for Production
```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

### Update Auth0 Credentials
Edit `frontend/.env.local`:
```bash
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your_client_id
VITE_AUTH0_CALLBACK_URL=http://localhost:4040/callback
```

## Troubleshooting

### Auth0 Login Not Working

1. **Check browser console** for error messages
2. **Verify Auth0 credentials** in `.env.local`
3. **Check Auth0 Dashboard**:
   - Go to Applications > Your App
   - Verify "Allowed Callback URLs" includes `http://localhost:4040/callback`
   - Verify "Allowed Web Origins" includes `http://localhost:4040`

### Port Already in Use

If port 4040 is in use:
```bash
# Find process using port
lsof -i :4040  (on Mac/Linux)
# Or change port in vite.config.ts
```

### Database Connection Issues

1. Ensure MongoDB is running
2. Check `MONGODB_URI` in `backend/.env`
3. Verify database credentials

## Next Steps

1. ✅ Explore the dashboard
2. ✅ Try the workspace features
3. ✅ Set up workspace milestones
4. ✅ Invite friends to personal space
5. ✅ Configure AI insights

## Support

For detailed documentation:
- `docs/AUTHENTICATION.md` - Custom JWT auth system
- `docs/AUTH0_SETUP.md` - Auth0 configuration guide
- `README.md` - Project overview

---

**Ready to go!** 🚀 Start your terminals and navigate to http://localhost:4040
