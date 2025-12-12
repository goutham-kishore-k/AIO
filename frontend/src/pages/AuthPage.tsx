import React, { useState, useEffect } from 'react'
import { LoginForm } from '../components/LoginForm'
import { RegisterForm } from '../components/RegisterForm'
import { useAuthStore } from '../services/auth.store'
import '../styles/auth.css'

type AuthMode = 'login' | 'register'

export const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('login')
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  useEffect(() => {
    // Check auth on mount
    useAuthStore.getState().checkAuth()
  }, [])

  if (isAuthenticated) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-success">
            <h1>✅ Welcome to AIO²!</h1>
            <p>You are now authenticated and ready to explore the platform.</p>
            <a href="/dashboard" className="auth-button" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '1rem' }}>
              Go to Dashboard
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {mode === 'login' ? (
          <LoginForm
            onSuccess={() => window.location.href = '/dashboard'}
            onSwitchToRegister={() => setMode('register')}
          />
        ) : (
          <RegisterForm
            onSuccess={() => window.location.href = '/dashboard'}
            onSwitchToLogin={() => setMode('login')}
          />
        )}
      </div>
    </div>
  )
}
