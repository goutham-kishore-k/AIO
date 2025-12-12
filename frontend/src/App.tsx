import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Auth0ProviderWithNavigate } from './components/Auth0ProviderWithNavigate'
import { NavBar } from './components/NavBar'
import { PageLoader } from './components/PageLoader'
import { HomePage } from './pages/HomePage'
import { CallbackPage } from './pages/CallbackPage'
import { DashboardPage } from './pages/DashboardPage'
import { ProfilePage } from './pages/ProfilePage'
import { WorkspacePage } from './pages/WorkspacePage'
import { PersonalPage } from './pages/PersonalPage'
import { NotFoundPage } from './pages/NotFoundPage'
import './App.css'

function App() {
  return (
    <Router>
      <Auth0ProviderWithNavigate>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/callback" element={<CallbackPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
          <Route path="/personal" element={<PersonalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Auth0ProviderWithNavigate>
    </Router>
  )
}

export default App
