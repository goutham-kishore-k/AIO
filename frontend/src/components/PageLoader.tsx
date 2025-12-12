import React from 'react'

interface PageLoaderProps {
  message?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="page-loader">
      <div className="loader"></div>
      <p>{message}</p>
    </div>
  )
}
