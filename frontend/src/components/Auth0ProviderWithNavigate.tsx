import React from 'react'
import { Auth0Provider } from '@auth0/auth0-react'
import { useNavigate } from 'react-router-dom'
import { appEnv } from '../config/env'

interface Auth0ProviderWithNavigateProps {
  children: React.ReactNode
}

function Auth0ProviderInner({ children }: Auth0ProviderWithNavigateProps) {
  const navigate = useNavigate()

  const onRedirectCallback = (appState: any) => {
    navigate(appState?.returnTo || '/dashboard')
  }

  const auth0Domain = appEnv.auth0Domain
  const auth0ClientId = appEnv.auth0ClientId
  const auth0CallbackUrl = appEnv.auth0CallbackUrl
  const auth0Audience = appEnv.auth0Audience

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
