import React, { useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { AuthenticationGuard } from '../components/AuthenticationGuard'
import { FriendsList } from '../components/FriendsList'
import { MoviesSection } from '../components/MoviesSection'
import { MusicSection } from '../components/MusicSection'
import { WatchPartySection } from '../components/WatchPartySection'
import '../styles/personal.css'

export const PersonalPage: React.FC = () => {
  const { user } = useAuth0()
  const [activeTab, setActiveTab] = useState<'friends' | 'movies' | 'music' | 'watch'>('friends')

  return (
    <AuthenticationGuard>
      <div className="page-layout">
        <h1>👥 Personal Buddy</h1>
        
        <div className="personal-container">
          <div className="personal-intro">
            <p>Welcome to your social space, {user?.given_name}!</p>
            <p>Connect with friends, watch movies, and share music.</p>
          </div>

          <div className="personal-tabs">
            <button 
              className={`tab ${activeTab === 'friends' ? 'active' : ''}`}
              onClick={() => setActiveTab('friends')}
            >
              👫 Friends
            </button>
            <button 
              className={`tab ${activeTab === 'movies' ? 'active' : ''}`}
              onClick={() => setActiveTab('movies')}
            >
              🎬 Movies & Series
            </button>
            <button 
              className={`tab ${activeTab === 'music' ? 'active' : ''}`}
              onClick={() => setActiveTab('music')}
            >
              🎵 Music
            </button>
            <button 
              className={`tab ${activeTab === 'watch' ? 'active' : ''}`}
              onClick={() => setActiveTab('watch')}
            >
              👁️ Watch Together
            </button>
          </div>

          <div className="personal-content">
            {activeTab === 'friends' && <FriendsList />}
            
            {activeTab === 'movies' && <MoviesSection />}
            
            {activeTab === 'music' && <MusicSection />}
            
            {activeTab === 'watch' && <WatchPartySection />}
          </div>
        </div>
      </div>
    </AuthenticationGuard>
  )
}
