import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { useTokenManagement } from '../hooks/useTokenManagement'

interface AuthenticationGuardProps {
  children: React.ReactNode;
}

export const AuthenticationGuard: React.FC<AuthenticationGuardProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth0()
  
  // Store Auth0 token in localStorage for API requests
  useTokenManagement()

  if (isLoading) {
    return (
      <div className="page-loader">
        <div className="loader"></div>
        <p>Loading authentication...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="authentication-guard">
        <h2>Access Denied</h2>
        <p>You must be logged in to access this page.</p>
        <p>Please log in or sign up to continue.</p>
      </div>
    )
  }

  return <>{children}</>
}
