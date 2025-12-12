# Auth0 Integration Setup for AIO²

## Overview

AIO² now integrates Auth0 for enterprise-grade authentication. Auth0 provides:

- 🔐 Secure authentication and authorization
- 🌍 Multi-tenant identity platform
- 👥 Social login (Google, GitHub, Facebook, etc.)
- 📱 Multi-factor authentication (MFA)
- ⚙️ Flexible rules and policies
- 🛡️ Security and compliance (HIPAA, SOC 2, GDPR)

## Setup Instructions

### 1. Create Auth0 Account

1. Go to [Auth0.com](https://auth0.com)
2. Sign up for a free account
3. Create a new tenant (if needed)

### 2. Create Auth0 Application

1. Navigate to **Applications** > **Applications**
2. Click **Create Application**
3. Choose application name: `AIO² Frontend`
4. Select **Single Page Web Applications**
5. Click **Create**

### 3. Configure Application Settings

1. Go to the **Settings** tab
2. Under **Application URIs**:
   - **Allowed Callback URLs**: `http://localhost:3000/callback`
   - **Allowed Logout URLs**: `http://localhost:3000`
   - **Allowed Web Origins**: `http://localhost:3000`

3. Save changes

### 4. Get Your Credentials

Under the **Settings** tab, note:
- **Domain**: `your-domain.auth0.com`
- **Client ID**: `your_client_id_here`

### 5. Create API (Optional but Recommended)

For backend integration:

1. Navigate to **APIs**
2. Click **Create API**
3. Name: `AIO² API`
4. Identifier: `https://aio-square-api.example.com`
5. Click **Create**

### 6. Frontend Environment Setup

Create `.env.local` or update `.env` in the `frontend` directory:

```env
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your_client_id_here
VITE_AUTH0_AUDIENCE=https://aio-square-api.example.com
```

Or for React apps:

```env
REACT_APP_AUTH0_DOMAIN=your-domain.auth0.com
REACT_APP_AUTH0_CLIENT_ID=your_client_id_here
REACT_APP_AUTH0_AUDIENCE=https://aio-square-api.example.com
```

### 7. Update Backend (Optional)

To integrate Auth0 with your backend:

```bash
npm install --save express-oauth2-jwt-bearer
```

Create `src/middleware/auth0.ts`:

```typescript
import { auth } from 'express-oauth2-jwt-bearer';

export const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
});
```

Use in routes:

```typescript
app.get('/api/protected', checkJwt, (req, res) => {
  res.json({ message: 'Protected route', user: req.auth });
});
```

## Component Usage

### Login Button

```tsx
import { LoginButton } from './components/LoginButton'

<LoginButton />
```

### Signup Button

```tsx
import { SignupButton } from './components/SignupButton'

<SignupButton />
```

### Logout Button

```tsx
import { LogoutButton } from './components/LogoutButton'

<LogoutButton />
```

### Protected Route

```tsx
import { AuthenticationGuard } from './components/AuthenticationGuard'

<AuthenticationGuard>
  <YourProtectedComponent />
</AuthenticationGuard>
```

### Access User Info

```tsx
import { useAuth0 } from '@auth0/auth0-react'

function MyComponent() {
  const { user, isAuthenticated, isLoading } = useAuth0()

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!isAuthenticated) {
    return <div>Please log in</div>
  }

  return <div>Welcome, {user?.name}!</div>
}
```

### Get Access Token

```tsx
import { useAuth0 } from '@auth0/auth0-react'

function MyComponent() {
  const { getAccessTokenSilently } = useAuth0()

  const callAPI = async () => {
    const token = await getAccessTokenSilently()
    // Use token to call your backend API
    const response = await fetch('/api/protected', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    const data = await response.json()
  }

  return <button onClick={callAPI}>Call API</button>
}
```

## User Object Structure

The `user` object from Auth0 contains:

```typescript
{
  sub: "auth0|12345",              // Unique user identifier
  name: "John Doe",                // User's full name
  given_name: "John",              // User's first name
  family_name: "Doe",              // User's last name
  email: "john@example.com",       // User's email
  email_verified: true,            // Email verification status
  picture: "https://...",          // User's profile picture
  locale: "en",                    // User's locale
  updated_at: "2024-01-01T...",   // Last update timestamp
  [custom_claim]: "value"          // Custom claims if configured
}
```

## Customizing the Auth0 Experience

### Add Custom Claims

In Auth0 Dashboard:

1. Go to **Rules**
2. Create a new rule
3. Add custom claims to the token:

```javascript
module.exports = function(user, context, callback) {
  context.idToken['https://aio-square.example.com/roles'] = user.app_metadata.roles;
  callback(null, user, context);
};
```

Access in React:

```tsx
const { user } = useAuth0()
const roles = user['https://aio-square.example.com/roles']
```

### Configure Social Connections

1. Go to **Connections** > **Social**
2. Enable providers (Google, GitHub, Facebook, etc.)
3. Provide API credentials for each provider

## Production Deployment

### Update Environment Variables

For production, update your environment variables:

```env
VITE_AUTH0_DOMAIN=your-production-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your_production_client_id
VITE_AUTH0_AUDIENCE=https://aio-square-api.production.com
```

### Auth0 Application Settings

Update in Auth0 Dashboard:

- **Allowed Callback URLs**: `https://yourdomain.com/callback`
- **Allowed Logout URLs**: `https://yourdomain.com`
- **Allowed Web Origins**: `https://yourdomain.com`

### Email Configuration

1. Go to **Email Templates**
2. Configure custom email templates for:
   - Email verification
   - Password reset
   - Welcome emails

## Troubleshooting

### Issue: "Invalid API Identifier"

**Solution**: Ensure the `VITE_AUTH0_AUDIENCE` matches the API identifier in Auth0 Dashboard.

### Issue: Callback URL mismatch

**Solution**: Check that the callback URL in Auth0 Dashboard matches your application's redirect URL.

### Issue: Token not being sent to API

**Solution**: Use `getAccessTokenSilently()` to get a valid token for your API calls.

### Issue: User info not loading

**Solution**: Check browser console for errors. Ensure Auth0 domain and client ID are correct.

## Security Best Practices

1. ✅ Always use HTTPS in production
2. ✅ Keep API credentials secure (use environment variables)
3. ✅ Enable multi-factor authentication (MFA)
4. ✅ Use strong password policies
5. ✅ Regular security audits
6. ✅ Monitor failed login attempts
7. ✅ Use refresh tokens safely
8. ✅ Implement rate limiting

## Integration with AIO² Backend

To integrate Auth0 with the AIO² backend:

### 1. Verify JWT Tokens

```typescript
import { auth } from 'express-oauth2-jwt-bearer'

const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
})

router.get('/api/protected', checkJwt, (req, res) => {
  const userId = req.auth.sub
  res.json({ userId, message: 'Protected endpoint' })
})
```

### 2. Store User Data

After first login, sync user data to your database:

```typescript
// In Auth0 rule or action
module.exports = function(user, context, callback) {
  // Call your backend API to sync user
  const axios = require('axios')
  axios.post('https://yourdomain.com/api/users/sync', {
    auth0_id: user.user_id,
    email: user.email,
    name: user.name
  })
  callback(null, user, context)
}
```

## Additional Resources

- [Auth0 Documentation](https://auth0.com/docs)
- [Auth0 React SDK](https://github.com/auth0/auth0-react)
- [Auth0 Rules](https://auth0.com/docs/rules)
- [Auth0 Actions](https://auth0.com/docs/actions)

## Support

For issues or questions:

1. Check [Auth0 Community](https://community.auth0.com)
2. Review [Auth0 Docs](https://auth0.com/docs)
3. Contact Auth0 support

---

**Last Updated**: December 10, 2025
**Version**: 1.0.0
