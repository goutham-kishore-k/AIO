import React from 'react'

export const DashboardPage: React.FC = () => {
  return (
    <div className="page-layout">
      <h1>Dashboard</h1>
      <p>Welcome to your AIO² dashboard. Coming soon with more features!</p>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Quick Stats</h2>
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Workspace Status</span>
              <span className="stat-value">Active</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total Points</span>
              <span className="stat-value">0</span>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Recent Activity</h2>
          <p className="empty-state">No recent activity</p>
        </div>
      </div>
    </div>
  )
}
