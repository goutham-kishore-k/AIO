import React, { useEffect } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { useNavigate } from 'react-router-dom'

export const CallbackPage: React.FC = () => {
  const { isLoading, error } = useAuth0()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading && !error) {
      // Redirect to dashboard after auth
      const timer = setTimeout(() => {
        navigate('/dashboard')
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [isLoading, error, navigate])

  return (
    <div className="page-loader">
      <div className="loader"></div>
      <p>Processing authentication...</p>
      {error && (
        <div className="error-message">
          <p>Authentication error: {error.message}</p>
        </div>
      )}
    </div>
  )
}
