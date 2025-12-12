import { useEffect } from 'react'
import { useAuth0 } from '@auth0/auth0-react'

/**
 * Hook to manage Auth0 token storage in localStorage
 * Retrieves the Auth0 access token and stores it for API requests
 */
export const useTokenManagement = () => {
  const { isAuthenticated, getAccessTokenSilently, user } = useAuth0()

  useEffect(() => {
    const storeToken = async () => {
      if (isAuthenticated && user) {
        try {
          console.log('🔐 Auth0 user authenticated:', user.email);
          
          // Get Auth0 access token with audience to get a proper JWT
          const token = await getAccessTokenSilently({
            authorizationParams: {
              audience: process.env.VITE_AUTH0_AUDIENCE || `https://${process.env.VITE_AUTH0_DOMAIN || 'gouthamdev.us.auth0.com'}/api/v2/`,
              scope: 'openid profile email',
            },
          });

          console.log('✅ Auth0 token retrieved:', token ? `${token.length} chars` : 'null');
          console.log('Token preview:', token?.substring(0, 50) + '...');
          
          // Decode the token to see what it contains (without verification)
          const parts = token.split('.');
          if (parts.length === 3) {
            try {
              const header = JSON.parse(atob(parts[0]));
              const payload = JSON.parse(atob(parts[1]));
              console.log('Token header:', header);
              console.log('Token payload:', payload);
              console.log('Token issuer:', payload.iss);
              console.log('Token subject:', payload.sub);
            } catch (e) {
              console.log('Could not decode token payload');
            }
          }
          
          // Store in localStorage for API requests
          localStorage.setItem('accessToken', token);
          localStorage.setItem('user', JSON.stringify(user));
          console.log('💾 Token stored in localStorage');
        } catch (error) {
          console.error('❌ Failed to retrieve Auth0 token:', error);
          // If token retrieval fails, clear localStorage
          localStorage.removeItem('accessToken');
          localStorage.removeItem('user');
        }
      } else {
        console.log('⚠️ User not authenticated - clearing tokens');
        // Not authenticated - clear tokens
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
      }
    }

    storeToken()
  }, [isAuthenticated, getAccessTokenSilently, user])
}
