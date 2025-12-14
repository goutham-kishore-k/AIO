import React from 'react'
import { Auth0Provider } from '@auth0/auth0-react'
import { useNavigate } from 'react-router-dom'

interface Auth0ProviderWithNavigateProps {
  children: React.ReactNode
}

function Auth0ProviderInner({ children }: Auth0ProviderWithNavigateProps) {
  const navigate = useNavigate()

  const onRedirectCallback = (appState: any) => {
    navigate(appState?.returnTo || '/dashboard')
  }

  // Support both Vite and React App env vars
  const auth0Domain = 
    process.env.VITE_AUTH0_DOMAIN || 
    process.env.REACT_APP_AUTH0_DOMAIN || 
    'gouthamdev.us.auth0.com'
    
  const auth0ClientId = 
    process.env.VITE_AUTH0_CLIENT_ID || 
    process.env.REACT_APP_AUTH0_CLIENT_ID || 
    'N5QN9jAn8C43RH69OAvBNmeQYhnm6Hxm'
    
  const auth0CallbackUrl = 
    process.env.VITE_AUTH0_CALLBACK_URL || 
    process.env.REACT_APP_AUTH0_CALLBACK_URL || 
    `${window.location.origin}/callback`

  const auth0Audience = 
    process.env.VITE_AUTH0_AUDIENCE || 
    `https://${auth0Domain}/api/v2/`

  if (!auth0Domain || !auth0ClientId) {
    console.warn('Auth0 credentials not fully configured. Please set environment variables.')
    console.warn(`Domain: ${auth0Domain}, Client ID: ${auth0ClientId}`)
  }

  return (
    <Auth0Provider
      domain={auth0Domain}
      clientId={auth0ClientId}
      authorizationParams={{
        redirect_uri: auth0CallbackUrl,
        audience: auth0Audience,
        scope: 'openid profile email',
      }}
      onRedirectCallback={onRedirectCallback}
      cacheLocation="localstorage"
    >
      {children}
    </Auth0Provider>
  )
}

export const Auth0ProviderWithNavigate: React.FC<Auth0ProviderWithNavigateProps> = ({ children }) => {
  return <Auth0ProviderInner>{children}</Auth0ProviderInner>
}
