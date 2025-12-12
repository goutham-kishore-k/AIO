import React, { useEffect, useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { friendsAPI, Friend } from '../services/personal.service'
import '../styles/personal.css'

export const FriendsList: React.FC = () => {
  const { isAuthenticated, isLoading: auth0Loading, getAccessTokenSilently } = useAuth0()
  const [friends, setFriends] = useState<Friend[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<(Friend & { isFriend: boolean })[]>([])
  const [searching, setSearching] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    if (!auth0Loading && isAuthenticated) {
      loadFriends()
    }
  }, [auth0Loading, isAuthenticated])

  const loadFriends = async () => {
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
      } catch (tokenError) {
        console.error('❌ Failed to get token:', tokenError)
        setError('Authentication error. Please try logging out and back in.')
        setLoading(false)
        return
      }
      
      const response = await friendsAPI.getAll()
      setFriends(response.data.friends)
      setError(null)
    } catch (err: any) {
      console.error('❌ Error loading friends:', err)
      setError(err.response?.data?.error || 'Failed to load friends')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    
    if (!query.trim() || query.length < 2) {
      setSearchResults([])
      return
    }

    try {
      setSearching(true)
      const response = await friendsAPI.search(query)
      setSearchResults(response.data.results)
      setError(null)
    } catch (err: any) {
      console.error('❌ Error searching users:', err)
      setError(err.response?.data?.error || 'Failed to search users')
    } finally {
      setSearching(false)
    }
  }

  const handleAddFriend = async (friendId: string) => {
    try {
      await friendsAPI.add(friendId)
      setSuccess('Friend added successfully!')
      await loadFriends()
      setSearchQuery('')
      setSearchResults([])
      setShowSearch(false)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to add friend')
    }
  }

  const handleRemoveFriend = async (friendId: string, friendName: string) => {
    if (!window.confirm(`Remove ${friendName} from your friends?`)) return

    try {
      await friendsAPI.remove(friendId)
      setFriends(friends.filter(f => f._id !== friendId))
      setSuccess(`${friendName} removed from friends`)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to remove friend')
    }
  }

  if (loading) {
    return (
      <div className="friends-container">
        <div className="page-loader">
          <div className="loader"></div>
          <p>Loading friends...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="friends-container">
      <div className="friends-header">
        <h2>👫 My Friends</h2>
        <button 
          className="add-friend-btn"
          onClick={() => setShowSearch(!showSearch)}
        >
          {showSearch ? '✕ Cancel' : '➕ Add Friend'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {showSearch && (
        <div className="search-friends-section">
          <div className="search-input-wrapper">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by name, username, or email..."
              className="search-input"
              autoFocus
            />
            {searching && <span className="search-spinner">⏳</span>}
          </div>

          {searchResults.length > 0 && (
            <div className="search-results">
              <p className="results-count">Found {searchResults.length} user{searchResults.length !== 1 ? 's' : ''}</p>
              <div className="search-results-list">
                {searchResults.map((user) => (
                  <div key={user._id} className="search-result-card">
                    <div className="result-info">
                      <img 
                        src={user.profilePicture || 'https://via.placeholder.com/40x40?text=User'} 
                        alt={user.displayName}
                        className="result-avatar"
                      />
                      <div className="result-details">
                        <h4>{user.displayName}</h4>
                        <p className="result-username">@{user.username}</p>
                        <p className="result-email">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleAddFriend(user._id)}
                      disabled={user.isFriend}
                      className={`result-action-btn ${user.isFriend ? 'already-friend' : 'add'}`}
                    >
                      {user.isFriend ? '✓ Friend' : '➕ Add'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchQuery && !searching && searchResults.length === 0 && (
            <div className="no-results">
              <p>No users found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      )}

      {friends.length === 0 ? (
        <div className="empty-state-friends">
          <div className="empty-icon">👥</div>
          <h3>No friends yet</h3>
          <p>Start building your network by adding friends!</p>
          {!showSearch && (
            <button 
              className="add-friend-btn"
              onClick={() => setShowSearch(true)}
            >
              ➕ Add Your First Friend
            </button>
          )}
        </div>
      ) : (
        <div className="friends-list-section">
          <p className="friends-count">Total Friends: {friends.length}</p>
          <div className="friends-grid">
            {friends.map((friend) => (
              <div key={friend._id} className="friend-card">
                <img 
                  src={friend.profilePicture || 'https://via.placeholder.com/80x80?text=User'} 
                  alt={friend.displayName}
                  className="friend-avatar"
                />
                <div className="friend-info">
                  <h4 className="friend-name">{friend.displayName}</h4>
                  <p className="friend-username">@{friend.username}</p>
                  <p className="friend-email">{friend.email}</p>
                </div>
                <button
                  onClick={() => handleRemoveFriend(friend._id, friend.displayName)}
                  className="remove-friend-btn"
                  title="Remove friend"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
