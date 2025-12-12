import React, { useState, useEffect } from 'react'
import { preferencesAPI, MediaPreferences } from '../services/personal.service'

export const MusicSection: React.FC = () => {
  const [preferences, setPreferences] = useState<MediaPreferences | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [newGenre, setNewGenre] = useState('')
  const [error, setError] = useState<string | null>(null)

  const genreOptions = [
    'Rock', 'Pop', 'Hip-Hop', 'Jazz', 'Classical', 'Electronic', 
    'Country', 'R&B', 'Indie', 'Metal', 'Folk', 'Soul'
  ]

  useEffect(() => {
    loadPreferences()
  }, [])

  const loadPreferences = async () => {
    try {
      setIsLoading(true)
      const response = await preferencesAPI.get()
      setPreferences(response.data.preferences)
    } catch (err: any) {
      console.error('Failed to load preferences:', err)
      setError('Failed to load your music preferences')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddGenre = async () => {
    if (!newGenre || !preferences) return

    try {
      const updatedGenres = [...new Set([...preferences.favoriteGenres, newGenre])]
      const response = await preferencesAPI.update({
        favoriteGenres: updatedGenres,
      })
      setPreferences(response.data.preferences)
      setNewGenre('')
      setError(null)
    } catch (err: any) {
      setError('Failed to add genre')
    }
  }

  const handleRemoveGenre = async (genre: string) => {
    if (!preferences) return

    try {
      const updatedGenres = preferences.favoriteGenres.filter(g => g !== genre)
      const response = await preferencesAPI.update({
        favoriteGenres: updatedGenres,
      })
      setPreferences(response.data.preferences)
    } catch (err: any) {
      setError('Failed to remove genre')
    }
  }

  if (isLoading) {
    return <div className="section-loader">Loading your music preferences...</div>
  }

  return (
    <div className="media-section">
      <div className="section-header">
        <h3>🎵 Music & Genres</h3>
        <button 
          className="edit-btn" 
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? '✓ Done' : '✏️ Edit'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {isEditing && (
        <div className="add-media-form">
          <select
            value={newGenre}
            onChange={(e) => setNewGenre(e.target.value)}
            className="media-input"
          >
            <option value="">Select a genre...</option>
            {genreOptions
              .filter(genre => !preferences?.favoriteGenres.includes(genre))
              .map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))
            }
          </select>
          <button onClick={handleAddGenre} className="add-media-btn" disabled={!newGenre}>
            + Add Genre
          </button>
        </div>
      )}

      <div className="genre-tags">
        {preferences?.favoriteGenres && preferences.favoriteGenres.length > 0 ? (
          preferences.favoriteGenres.map((genre, idx) => (
            <div key={idx} className="genre-tag">
              <span>{genre}</span>
              {isEditing && (
                <button
                  className="remove-tag-btn"
                  onClick={() => handleRemoveGenre(genre)}
                >
                  ✕
                </button>
              )}
            </div>
          ))
        ) : (
          <p className="empty-state">
            No favorite genres yet. {isEditing ? 'Add some to get started!' : 'Edit to add your favorites.'}
          </p>
        )}
      </div>

      <div className="genres-info">
        <p>Total favorite genres: <strong>{preferences?.favoriteGenres?.length || 0}</strong></p>
      </div>
    </div>
  )
}
