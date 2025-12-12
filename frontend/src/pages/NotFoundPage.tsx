import React from 'react'

export const NotFoundPage: React.FC = () => {
  return (
    <div className="page-layout">
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a href="/" className="home-link">Return to Home</a>
    </div>
  )
}
