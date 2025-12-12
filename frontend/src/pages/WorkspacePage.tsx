import React, { useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { AuthenticationGuard } from '../components/AuthenticationGuard'
import { MilestoneList } from '../components/MilestoneList'
import { MilestoneForm } from '../components/MilestoneForm'

export const WorkspacePage: React.FC = () => {
  const { user } = useAuth0()
  const [showMilestoneForm, setShowMilestoneForm] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleMilestoneCreated = () => {
    setShowMilestoneForm(false)
    setRefreshKey(prev => prev + 1)
  }

  return (
    <AuthenticationGuard>
      <div className="page-layout">
        <h1>💼 Workspace Buddy</h1>
        
        <div className="workspace-container">
          <div className="workspace-intro">
            <p>Welcome to your productivity workspace, {user?.given_name}!</p>
            <p>Here you can set milestones, earn points, and get AI-powered insights.</p>
          </div>

          <div className="workspace-actions">
            <button 
              className="workspace-btn primary"
              onClick={() => setShowMilestoneForm(!showMilestoneForm)}
            >
              {showMilestoneForm ? '✕ Cancel' : '➕ Create Milestone'}
            </button>
          </div>

          {showMilestoneForm && (
            <MilestoneForm 
              onSuccess={handleMilestoneCreated}
              onClose={() => setShowMilestoneForm(false)}
            />
          )}

          <MilestoneList key={refreshKey} />
        </div>
      </div>
    </AuthenticationGuard>
  )
}
