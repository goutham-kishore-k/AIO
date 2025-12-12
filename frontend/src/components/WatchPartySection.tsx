import React, { useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { watchPartiesAPI } from '../services/personal.service'

interface CreateWatchPartyProps {
  onPartyCreated?: () => void
}

export const WatchPartySection: React.FC<CreateWatchPartyProps> = ({ onPartyCreated }) => {
  const { user } = useAuth0()
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    mediaType: 'movie' as 'movie' | 'show' | 'music',
    mediaId: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCreateParty = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!formData.title.trim() || !formData.mediaId.trim()) {
      setError('Please fill in all fields')
      return
    }

    try {
      await watchPartiesAPI.create(formData)
      setSuccess(`Watch party "${formData.title}" created! Ready to invite friends.`)
      setFormData({
        title: '',
        mediaType: 'movie',
        mediaId: '',
      })
      setIsCreating(false)
      setTimeout(() => setSuccess(null), 3000)
      onPartyCreated?.()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create watch party')
    }
  }

  return (
    <div className="watch-party-section">
      <div className="section-header">
        <h3>👁️ Watch Together</h3>
        {!isCreating && (
          <button 
            className="create-btn"
            onClick={() => setIsCreating(true)}
          >
            + Create Watch Party
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {isCreating ? (
        <form className="watch-party-form" onSubmit={handleCreateParty}>
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Movie Night - Inception"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="mediaType">Content Type</label>
            <select
              id="mediaType"
              name="mediaType"
              value={formData.mediaType}
              onChange={handleInputChange}
              className="form-input"
            >
              <option value="movie">🎬 Movie</option>
              <option value="show">📺 TV Show</option>
              <option value="music">🎵 Music</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="mediaId">Content ID / Link</label>
            <input
              id="mediaId"
              type="text"
              name="mediaId"
              value={formData.mediaId}
              onChange={handleInputChange}
              placeholder="e.g., tt1375666"
              className="form-input"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Create Party
            </button>
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => setIsCreating(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="info-box">
          <p>👋 Hi <strong>{user?.given_name}</strong>!</p>
          <p>Create a watch party and invite your friends to enjoy content together in real-time.</p>
          <ul className="features-list">
            <li>🎬 Host movies and TV shows</li>
            <li>🎵 Share music playlists</li>
            <li>💬 Chat with friends during events</li>
            <li>🏆 Earn points for each party</li>
          </ul>
        </div>
      )}
    </div>
  )
}
