import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { LoginButton } from '../components/LoginButton'
import { SignupButton } from '../components/SignupButton'

export const HomePage: React.FC = () => {
  const { isAuthenticated, user } = useAuth0()

  return (
    <div className="home-page">
      <div className="hero-banner">
        <h1>🚀 AIO² - All-In-One Artificial Intelligence Operator</h1>
        <p>Your unified workspace and social platform, powered by AI</p>
        
        {!isAuthenticated ? (
          <div className="auth-buttons">
            <LoginButton />
            <SignupButton />
          </div>
        ) : (
          <div className="welcome-section">
            <h2>Welcome, {user?.name}! 👋</h2>
            <p>You're ready to explore AIO². Start with your workspace or personal space.</p>
            <div className="feature-buttons">
              <a href="/workspace" className="feature-btn">💼 Workspace Buddy</a>
              <a href="/personal" className="feature-btn">👥 Personal Buddy</a>
              <a href="/profile" className="feature-btn">👤 Your Profile</a>
            </div>
          </div>
        )}
      </div>

      <section className="features-section">
        <h2>Platform Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>💼 Workspace Buddy</h3>
            <p>Set milestones, earn points, get AI-powered insights</p>
          </div>
          <div className="feature-card">
            <h3>👥 Personal Buddy</h3>
            <p>Connect with friends, watch movies, share music</p>
          </div>
          <div className="feature-card">
            <h3>🤖 AI Operator</h3>
            <p>Daily summaries and personalized recommendations</p>
          </div>
          <div className="feature-card">
            <h3>🏆 Achievements</h3>
            <p>Earn badges and showcase your accomplishments</p>
          </div>
        </div>
      </section>
    </div>
  )
}
