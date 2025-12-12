# AIO² Authentication System Documentation

## Overview

AIO² implements a comprehensive JWT-based authentication system with secure password hashing, token management, and role-based access control.

## Architecture

### Backend Components

#### 1. **Security Layer** (`src/security/`)

- **encryption.ts** - Data encryption/decryption using AES-256-CBC
- **password.ts** - Password hashing with bcrypt and strength validation
- **token.ts** - JWT token generation and verification

#### 2. **Middleware** (`src/middleware/auth.ts`)

- `authMiddleware` - Validates JWT tokens and protects routes
- `optionalAuthMiddleware` - Optional authentication for routes that support both authenticated and unauthenticated users

#### 3. **Services** (`src/services/auth.service.ts`)

Core authentication logic:
- User registration with validation
- User login with password verification
- Token refresh handling
- User data validation

#### 4. **Routes** (`src/api/auth.routes.ts`)

API endpoints:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/verify` - Verify token validity
- `POST /api/auth/logout` - Logout user

### Frontend Components

#### 1. **Services** (`src/services/auth.service.ts`)

- Axios instance with interceptors
- Token refresh automation
- API methods for auth operations

#### 2. **State Management** (`src/services/auth.store.ts`)

Zustand store for authentication state:
- `user` - Current user data
- `isAuthenticated` - Auth status
- `isLoading` - Loading state
- `error` - Error messages

#### 3. **Components**

- **LoginForm.tsx** - User login interface
- **RegisterForm.tsx** - User registration interface
- **ProtectedRoute.tsx** - Route protection wrapper
- **AuthPage.tsx** - Main auth page

#### 4. **Styles** (`src/styles/auth.css`)

Beautiful, responsive authentication UI with:
- Gradient backgrounds
- Smooth transitions
- Error/success messages
- Form validation feedback

## API Endpoints

### Register
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}

Response: 201 Created
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "johndoe",
      "email": "john@example.com",
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "message": "User registered successfully"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "user": { ... }
  },
  "message": "Login successful"
}
```

### Refresh Token
```bash
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGc..."
}

Response: 200 OK
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "user": { ... }
  }
}
```

### Verify Token
```bash
POST /api/auth/verify
Authorization: Bearer eyJhbGc...

Response: 200 OK
{
  "success": true,
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "user": { ... }
  },
  "message": "Token is valid"
}
```

### Logout
```bash
POST /api/auth/logout
Authorization: Bearer eyJhbGc...

Response: 200 OK
{
  "success": true,
  "message": "Logout successful"
}
```

## Password Requirements

Passwords must meet these criteria:
- ✅ Minimum 8 characters
- ✅ At least 1 uppercase letter
- ✅ At least 1 lowercase letter
- ✅ At least 1 number
- ✅ At least 1 special character (!@#$%^&*)

Example: `SecurePass123!`

## Frontend Usage

### Login
```typescript
import { useAuthStore } from './services/auth.store'

function LoginComponent() {
  const login = useAuthStore((state) => state.login)

  const handleLogin = async () => {
    try {
      await login('user@example.com', 'password')
      // User is now authenticated
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  return <button onClick={handleLogin}>Login</button>
}
```

### Register
```typescript
const register = useAuthStore((state) => state.register)

await register({
  username: 'johndoe',
  email: 'john@example.com',
  password: 'SecurePass123!',
  firstName: 'John',
  lastName: 'Doe'
})
```

### Check Authentication Status
```typescript
const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
const user = useAuthStore((state) => state.user)

if (isAuthenticated) {
  console.log(`Welcome, ${user?.firstName}!`)
}
```

### Protect Routes
```typescript
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>
```

## Environment Variables

Create `.env` file in backend:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/aio-square

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRE=7d

# Encryption
ENCRYPTION_KEY=your-32-character-encryption-key-here
ENCRYPTION_ALGORITHM=aes-256-cbc

# CORS
CORS_ORIGIN=http://localhost:3000
```

## Security Features

1. **Password Hashing** - bcryptjs with 10 salt rounds
2. **JWT Tokens** - Secure token-based authentication
3. **Token Refresh** - Automatic token refresh on expiry
4. **Encryption** - AES-256 encryption for sensitive data
5. **CORS** - Cross-origin resource sharing protection
6. **Input Validation** - Server-side validation for all inputs
7. **Password Strength** - Enforced password complexity

## Token Flow

```
1. User registers/logs in
   ↓
2. Server validates credentials
   ↓
3. Server generates Access Token (7 days) & Refresh Token (30 days)
   ↓
4. Client stores tokens in localStorage
   ↓
5. Client sends Access Token with each API request (Bearer token)
   ↓
6. If token expires, client sends Refresh Token
   ↓
7. Server validates Refresh Token and issues new Access Token
   ↓
8. If Refresh Token invalid, user redirected to login
```

## Development Setup

### Start Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your settings
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend
```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:3000
```

## Testing Authentication

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "TestPass123!",
    "firstName": "Test",
    "lastName": "User"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'

# Verify Token
curl -X POST http://localhost:5000/api/auth/verify \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Future Enhancements

- [ ] OAuth2 integration (Google, GitHub)
- [ ] Two-factor authentication (2FA)
- [ ] Email verification
- [ ] Password reset via email
- [ ] Device fingerprinting
- [ ] Rate limiting on auth endpoints
- [ ] Token blacklisting
- [ ] Session management
- [ ] Biometric authentication

## Troubleshooting

### Token Expired
- Frontend automatically refreshes tokens
- If refresh fails, user is redirected to login

### Invalid Credentials
- Check email and password
- Ensure user exists
- Verify password strength

### CORS Errors
- Check CORS_ORIGIN in .env
- Ensure frontend URL matches

### MongoDB Connection Failed
- Verify MONGODB_URI in .env
- Ensure MongoDB is running
- Check network connectivity

## Support

For issues or questions, please refer to the main AIO² documentation or create an issue in the repository.
