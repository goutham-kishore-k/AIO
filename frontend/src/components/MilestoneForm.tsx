import React, { useState } from 'react'
import { milestoneAPI, CreateMilestoneData } from '../services/workspace.service'
import '../styles/workspace.css'

interface MilestoneFormProps {
  onSuccess?: () => void
  onClose?: () => void
}

export const MilestoneForm: React.FC<MilestoneFormProps> = ({ onSuccess, onClose }) => {
  const [formData, setFormData] = useState<CreateMilestoneData>({
    title: '',
    description: '',
    targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    pointsReward: 100,
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: name === 'pointsReward' ? parseInt(value) || 0 : value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    if (!formData.title.trim()) {
      setError('Title is required')
      return
    }

    try {
      setLoading(true)
      await milestoneAPI.create(formData)
      setSuccess(true)
      setFormData({
        title: '',
        description: '',
        targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        pointsReward: 100,
      })
      
      setTimeout(() => {
        onSuccess?.()
      }, 1500)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create milestone')
      console.error('Error creating milestone:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="milestone-form-container">
      <div className="form-header">
        <h3>Create New Milestone</h3>
        {onClose && (
          <button onClick={onClose} className="close-btn">✕</button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="milestone-form">
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">✅ Milestone created successfully!</div>}

        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Complete Project Setup"
            maxLength={100}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your milestone..."
            rows={4}
            maxLength={500}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="targetDate">Target Date</label>
            <input
              type="date"
              id="targetDate"
              name="targetDate"
              value={formData.targetDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="pointsReward">Points Reward</label>
            <input
              type="number"
              id="pointsReward"
              name="pointsReward"
              value={formData.pointsReward}
              onChange={handleChange}
              min="10"
              max="1000"
              step="10"
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Milestone'}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="cancel-btn"
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
