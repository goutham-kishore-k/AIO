import React from 'react'
import { useAuthStore } from '../services/auth.store'

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, fallback }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (!isAuthenticated) {
    return fallback || <div>Please log in to access this page</div>
  }

  return <>{children}</>
}
