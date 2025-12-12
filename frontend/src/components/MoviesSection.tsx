import React, { useState, useEffect } from 'react'
import { preferencesAPI, MediaPreferences } from '../services/personal.service'

export const MoviesSection: React.FC = () => {
  const [preferences, setPreferences] = useState<MediaPreferences | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [newMovie, setNewMovie] = useState('')
  const [error, setError] = useState<string | null>(null)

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
      setError('Failed to load your movie preferences')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddMovie = async () => {
    if (!newMovie.trim() || !preferences) return

    try {
      const updatedMovies = [...preferences.favoriteMovies, newMovie]
      const response = await preferencesAPI.update({
        favoriteMovies: updatedMovies,
      })
      setPreferences(response.data.preferences)
      setNewMovie('')
      setError(null)
    } catch (err: any) {
      setError('Failed to add movie')
    }
  }

  const handleRemoveMovie = async (movie: string) => {
    if (!preferences) return

    try {
      const updatedMovies = preferences.favoriteMovies.filter(m => m !== movie)
      const response = await preferencesAPI.update({
        favoriteMovies: updatedMovies,
      })
      setPreferences(response.data.preferences)
    } catch (err: any) {
      setError('Failed to remove movie')
    }
  }

  if (isLoading) {
    return <div className="section-loader">Loading your movies...</div>
  }

  return (
    <div className="media-section">
      <div className="section-header">
        <h3>🎬 Movies & Series</h3>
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
          <input
            type="text"
            value={newMovie}
            onChange={(e) => setNewMovie(e.target.value)}
            placeholder="Add a movie title..."
            className="media-input"
            onKeyPress={(e) => e.key === 'Enter' && handleAddMovie()}
          />
          <button onClick={handleAddMovie} className="add-media-btn">
            + Add Movie
          </button>
        </div>
      )}

      <div className="media-list">
        {preferences?.favoriteMovies && preferences.favoriteMovies.length > 0 ? (
          preferences.favoriteMovies.map((movie, idx) => (
            <div key={idx} className="media-item">
              <span className="media-title">{movie}</span>
              {isEditing && (
                <button
                  className="remove-btn"
                  onClick={() => handleRemoveMovie(movie)}
                >
                  ✕
                </button>
              )}
            </div>
          ))
        ) : (
          <p className="empty-state">
            No favorite movies added yet. {isEditing ? 'Add one to get started!' : 'Edit to add your favorites.'}
          </p>
        )}
      </div>
    </div>
  )
}
