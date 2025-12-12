import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { LoginButton } from '../components/LoginButton'
import { LogoutButton } from '../components/LogoutButton'

interface NavBarProps {
  className?: string;
}

export const NavBar: React.FC<NavBarProps> = ({ className }) => {
  const { isAuthenticated, user } = useAuth0()

  return (
    <nav className={`nav-bar ${className || ''}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <a href="/">
            <span className="logo">AIO²</span>
          </a>
        </div>

        <div className="nav-items">
          {isAuthenticated ? (
            <>
              <a href="/dashboard" className="nav-link">Dashboard</a>
              <a href="/workspace" className="nav-link">Workspace</a>
              <a href="/personal" className="nav-link">Personal</a>
              <a href="/profile" className="nav-link">Profile</a>
              <div className="nav-user">
                <img
                  src={user?.picture}
                  alt={user?.name}
                  className="user-avatar"
                  title={user?.email}
                />
                <LogoutButton />
              </div>
            </>
          ) : (
            <>
              <a href="/" className="nav-link">Home</a>
              <LoginButton className="nav-login-btn" />
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
