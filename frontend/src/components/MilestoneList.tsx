import React, { useEffect, useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { milestoneAPI, Milestone } from '../services/workspace.service'
import '../styles/workspace.css'

export const MilestoneList: React.FC = () => {
  const { isAuthenticated, isLoading: auth0Loading, getAccessTokenSilently } = useAuth0()
  const [milestones, setMilestones] = useState<Milestone[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!auth0Loading && isAuthenticated) {
      loadMilestones()
    }
  }, [auth0Loading, isAuthenticated])

  const loadMilestones = async () => {
    try {
      setLoading(true)
      
      // Ensure we have a fresh token
      try {
        const token = await getAccessTokenSilently({
          authorizationParams: {
            audience: process.env.VITE_AUTH0_AUDIENCE || `https://${process.env.VITE_AUTH0_DOMAIN || 'gouthamdev.us.auth0.com'}/api/v2/`,
            scope: 'openid profile email',
          },
        })
        localStorage.setItem('accessToken', token)
        console.log('✅ Token refreshed before API call')
      } catch (tokenError) {
        console.error('❌ Failed to get token:', tokenError)
        setError('Authentication error. Please try logging out and back in.')
        setLoading(false)
        return
      }
      
      const response = await milestoneAPI.getAll()
      setMilestones(response.data.milestones)
      setError(null)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load milestones')
      console.error('Error loading milestones:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const response = await milestoneAPI.update(id, { status: newStatus })
      setMilestones(milestones.map(m => m._id === id ? response.data.milestone : m))
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update milestone')
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this milestone?')) return

    try {
      await milestoneAPI.delete(id)
      setMilestones(milestones.filter(m => m._id !== id))
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to delete milestone')
    }
  }

  if (loading) {
    return <div className="page-loader"><div className="loader"></div></div>
  }

  return (
    <div className="milestones-container">
      <h2>Your Milestones</h2>

      {error && <div className="error-message">{error}</div>}

      {milestones.length === 0 ? (
        <div className="empty-state">
          <p>No milestones yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="milestones-grid">
          {milestones.map((milestone) => (
            <div key={milestone._id} className={`milestone-card status-${milestone.status}`}>
              <div className="milestone-header">
                <h3>{milestone.title}</h3>
                <span className="status-badge">{milestone.status}</span>
              </div>

              {milestone.description && (
                <p className="milestone-description">{milestone.description}</p>
              )}

              <div className="milestone-meta">
                <span className="points">
                  🏆 {milestone.pointsReward} pts
                </span>
                <span className="target-date">
                  📅 {new Date(milestone.targetDate).toLocaleDateString()}
                </span>
              </div>

              <div className="milestone-actions">
                <select
                  value={milestone.status}
                  onChange={(e) => handleStatusChange(milestone._id, e.target.value)}
                  className="status-select"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                <button
                  onClick={() => handleDelete(milestone._id)}
                  className="delete-btn"
                  title="Delete milestone"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
