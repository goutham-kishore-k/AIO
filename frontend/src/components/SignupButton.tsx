import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'

interface SignupButtonProps {
  className?: string;
}

export const SignupButton: React.FC<SignupButtonProps> = ({ className }) => {
  const { loginWithRedirect } = useAuth0()

  return (
    <button
      onClick={() =>
        loginWithRedirect({
          authorizationParams: {
            screen_hint: 'signup',
          },
        })
      }
      className={`auth-button ${className || ''}`}
    >
      Sign Up
    </button>
  )
}
