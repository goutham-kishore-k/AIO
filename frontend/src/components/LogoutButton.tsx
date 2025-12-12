import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'

interface LogoutButtonProps {
  className?: string;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({ className }) => {
  const { logout } = useAuth0()

  return (
    <button
      onClick={() =>
        logout({
          logoutParams: {
            returnTo: window.location.origin,
          },
        })
      }
      className={`logout-btn ${className || ''}`}
    >
      Log Out
    </button>
  )
}
