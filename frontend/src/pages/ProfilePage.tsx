import React, { useState, useEffect } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { AuthenticationGuard } from '../components/AuthenticationGuard'
import { profileService, UserProfile } from '../services/profile.service'
import '../styles/profile.css'

export const ProfilePage: React.FC = () => {
  const { user, logout, isLoading: auth0Loading, getAccessTokenSilently } = useAuth0()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isChangingDP, setIsChangingDP] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  
  // Form states
  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [location, setLocation] = useState('')
  const [profilePicUrl, setProfilePicUrl] = useState('')

  useEffect(() => {
    if (!auth0Loading && user) {
      loadProfile()
    }
  }, [auth0Loading, user])

  const loadProfile = async () => {
    try {
      setLoading(true)
      
      if (!user) {
        setError('User not found')
        return
      }

      // Ensure we have a fresh token
      try {
        const token = await getAccessTokenSilently({
          authorizationParams: {
            audience: process.env.VITE_AUTH0_AUDIENCE || `https://${process.env.VITE_AUTH0_DOMAIN || 'gouthamdev.us.auth0.com'}/api/v2/`,
            scope: 'openid profile email',
          },
        })
        localStorage.setItem('accessToken', token)
      } catch (tokenError) {
        console.error('❌ Failed to get token:', tokenError)
        setError('Authentication error. Please try logging out and back in.')
        setLoading(false)
        return
      }

      // Fetch profile from API
      const response = await profileService.get()
      const fetchedProfile = response.data.profile
      
      setProfile(fetchedProfile)
      setDisplayName(fetchedProfile.displayName || '')
      setBio(fetchedProfile.bio || '')
      setLocation(fetchedProfile.location || '')
      setProfilePicUrl(fetchedProfile.profilePicture || user.picture || '')
    } catch (err: any) {
      console.error('Failed to load profile:', err)
      setError(err.response?.data?.error || 'Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setError(null)
      setSuccess(null)

      if (!profile) return

      // Save to backend API
      const response = await profileService.update({
        displayName,
        bio,
        location,
        profilePicture: profilePicUrl || profile.profilePicture || undefined,
      })

      // Update local state with response
      setProfile(response.data.profile)
      setSuccess(response.data.message || 'Profile updated successfully!')
      setIsEditing(false)

      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError(err.message || 'Failed to save profile')
    }
  }

  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file size (max 2MB for uploads)
    if (file.size > 2 * 1024 * 1024) {
      setError('File size must be less than 2MB')
      return
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file')
      return
    }

    // Create a preview URL and compress image
    const reader = new FileReader()
    reader.onload = async (event) => {
      try {
        const imageUrl = event.target?.result as string
        setProfilePicUrl(imageUrl)
        
        // Compress image before sending
        const canvas = document.createElement('canvas')
        const img = new Image()
        img.src = imageUrl
        
        img.onload = async () => {
          const maxWidth = 500
          const maxHeight = 500
          let width = img.width
          let height = img.height
          
          // Calculate scaled dimensions
          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width)
              width = maxWidth
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width * maxHeight) / height)
              height = maxHeight
            }
          }
          
          canvas.width = width
          canvas.height = height
          
          const ctx = canvas.getContext('2d')
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height)
            
            // Convert to compressed base64
            const compressedImageUrl = canvas.toDataURL('image/jpeg', 0.7)
            
            // Update preview
            setProfilePicUrl(compressedImageUrl)
            
            // Save profile picture to backend
            const response = await profileService.update({
              profilePicture: compressedImageUrl,
            })
            
            // Update profile with response
            setProfile(response.data.profile)
            setSuccess('Profile picture updated!')
            setIsChangingDP(false)
            setTimeout(() => setSuccess(null), 3000)
          }
        }
      } catch (err: any) {
        console.error('Failed to save profile picture:', err)
        setError(err.response?.data?.error || 'Failed to save profile picture')
        setIsChangingDP(false)
      }
    }
    reader.readAsDataURL(file)
  }

  if (loading) {
    return (
      <AuthenticationGuard>
        <div className="profile-page">
          <div className="page-loader">
            <div className="loader"></div>
            <p>Loading profile...</p>
          </div>
        </div>
      </AuthenticationGuard>
    )
  }

  if (!profile) {
    return (
      <AuthenticationGuard>
        <div className="profile-page">
          <div className="error-message">Failed to load profile</div>
        </div>
      </AuthenticationGuard>
    )
  }

  return (
    <AuthenticationGuard>
      <div className="profile-page">
        {/* Cover Photo Section */}
        <div className="profile-cover">
          <img 
            src={profile.coverPhoto || 'https://via.placeholder.com/1200x300?text=Cover+Photo'} 
            alt="Cover" 
            className="cover-image" 
          />
          <div className="cover-overlay"></div>
        </div>

        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-picture-container">
            <img 
              src={profile.profilePicture || user?.picture || 'https://via.placeholder.com/200x200?text=No+Photo'} 
              alt={profile.name}
              className="profile-picture"
            />
            <button 
              className="change-dp-btn"
              onClick={() => setIsChangingDP(true)}
              title="Change profile picture"
            >
              📷
            </button>
          </div>

          <div className="profile-info">
            <div className="profile-name-section">
              <h1 className="profile-name">{profile.displayName || profile.name}</h1>
              <p className="profile-email">@{profile.email.split('@')[0]}</p>
            </div>

            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-number">{profile.friends.length}</span>
                <span className="stat-label">Friends</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{profile.milestones || 0}</span>
                <span className="stat-label">Milestones</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{profile.points || 0}</span>
                <span className="stat-label">Points</span>
              </div>
            </div>

            <div className="profile-actions">
              {!isEditing ? (
                <>
                  <button 
                    className="profile-btn edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    ✏️ Edit Profile
                  </button>
                  <button 
                    className="profile-btn logout-btn"
                    onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                  >
                    🚪 Log Out
                  </button>
                </>
              ) : (
                <>
                  <button 
                    className="profile-btn save-btn"
                    onClick={handleSaveProfile}
                  >
                    ✓ Save
                  </button>
                  <button 
                    className="profile-btn cancel-btn"
                    onClick={() => setIsEditing(false)}
                  >
                    ✕ Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Messages */}
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {/* Profile Content */}
        <div className="profile-content">
          {isEditing ? (
            <div className="profile-edit-section">
              <h2>Edit Profile</h2>
              <form className="profile-form" onSubmit={handleSaveProfile}>
                <div className="form-group">
                  <label htmlFor="displayName">Display Name</label>
                  <input
                    id="displayName"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your display name"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself (max 160 characters)"
                    maxLength={160}
                    className="form-textarea"
                    rows={4}
                  />
                  <div className="char-count">{bio.length}/160</div>
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    id="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Your location"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    disabled
                    className="form-input disabled"
                  />
                  <small>Email cannot be changed</small>
                </div>
              </form>
            </div>
          ) : (
            <div className="profile-view-section">
              <div className="profile-section">
                <h3>👤 About</h3>
                <p className="section-content">
                  {profile.bio || 'No bio added yet. Edit your profile to add one!'}
                </p>
              </div>

              <div className="profile-section">
                <h3>📍 Location</h3>
                <p className="section-content">
                  {profile.location || 'Location not specified'}
                </p>
              </div>

              <div className="profile-section">
                <h3>📧 Contact</h3>
                <p className="section-content">{profile.email}</p>
              </div>

              <div className="profile-section">
                <h3>📅 Member Since</h3>
                <p className="section-content">
                  {profile.joinDate 
                    ? new Date(profile.joinDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : 'Recently'}
                </p>
              </div>

              <div className="profile-section">
                <h3>🎯 Achievements</h3>
                <div className="achievements-grid">
                  <div className="achievement-card">
                    <span className="achievement-emoji">🌟</span>
                    <p className="achievement-name">Getting Started</p>
                    <p className="achievement-desc">Joined the platform</p>
                  </div>
                  {profile.points! > 100 && (
                    <div className="achievement-card">
                      <span className="achievement-emoji">🏆</span>
                      <p className="achievement-name">Point Collector</p>
                      <p className="achievement-desc">Earned 100+ points</p>
                    </div>
                  )}
                  {profile.milestones! > 0 && (
                    <div className="achievement-card">
                      <span className="achievement-emoji">✅</span>
                      <p className="achievement-name">Goal Setter</p>
                      <p className="achievement-desc">Completed milestones</p>
                    </div>
                  )}
                  {profile.friends.length > 0 && (
                    <div className="achievement-card">
                      <span className="achievement-emoji">👥</span>
                      <p className="achievement-name">Social Butterfly</p>
                      <p className="achievement-desc">Made friends</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile Picture Change Modal */}
        {isChangingDP && (
          <div className="dp-change-modal">
            <div className="dp-modal-content">
              <button 
                className="dp-modal-close"
                onClick={() => setIsChangingDP(false)}
              >
                ✕
              </button>

              <h2>Change Profile Picture</h2>

              <div className="dp-change-container">
                <div className="dp-preview">
                  <img 
                    src={profilePicUrl || profile.profilePicture || user?.picture || 'https://via.placeholder.com/200x200?text=No+Photo'} 
                    alt="Preview"
                    className="dp-preview-image"
                  />
                </div>

                <div className="dp-upload-section">
                  <input
                    type="file"
                    id="dp-file-input"
                    accept="image/*"
                    onChange={handleProfilePictureUpload}
                    className="dp-file-input"
                  />
                  <label htmlFor="dp-file-input" className="dp-upload-label">
                    <span className="upload-icon">📸</span>
                    <span className="upload-text">Click to select image</span>
                    <small>Recommended: Square image (500x500px or larger)</small>
                  </label>
                </div>

                <div className="dp-info">
                  <h4>Requirements:</h4>
                  <ul>
                    <li>✓ JPG, PNG, or GIF format</li>
                    <li>✓ Maximum 5MB file size</li>
                    <li>✓ Recommended 500x500px or larger</li>
                  </ul>
                </div>
              </div>

              <button 
                className="dp-modal-done-btn"
                onClick={() => setIsChangingDP(false)}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthenticationGuard>
  )
}
