import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { User } from '../models/User';
import mongoose from 'mongoose';

const router = Router();

// Friend management endpoints
// GET /api/personal/friends - Get user's friends list with details
router.get('/friends', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const auth0Subject = (req as any).user.auth0Subject;
    
    // Find user by MongoDB ID first, then by Auth0 ID
    let user = await User.findById(userId).populate('friends', 'username firstName lastName email profilePicture');
    
    if (!user && auth0Subject) {
      user = await User.findOne({ auth0Id: auth0Subject }).populate('friends', 'username firstName lastName email profilePicture');
    }
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    const friendsList = (user.friends || []).map((friend: any) => ({
      _id: friend._id,
      username: friend.username,
      firstName: friend.firstName,
      lastName: friend.lastName,
      email: friend.email,
      profilePicture: friend.profilePicture,
      displayName: friend.firstName + ' ' + friend.lastName
    }));

    res.json({
      success: true,
      friends: friendsList,
      count: friendsList.length
    });
  } catch (error) {
    console.error('Error fetching friends:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch friends'
    });
  }
});

// GET /api/personal/friends/search/:query - Search for users to add as friends
// IMPORTANT: This route must come BEFORE /:friendId routes
router.get('/friends/search/:query', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const auth0Subject = (req as any).user.auth0Subject;
    const { query } = req.params;

    if (!query || query.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Search query must be at least 2 characters'
      });
    }

    // Find current user by MongoDB ID first, then by Auth0 ID
    let currentUser = await User.findById(userId);
    if (!currentUser && auth0Subject) {
      currentUser = await User.findOne({ auth0Id: auth0Subject });
    }

    if (!currentUser) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Search by username, firstName, or lastName
    const searchRegex = new RegExp(query, 'i');
    const users = await User.find(
      {
        $or: [
          { username: searchRegex },
          { firstName: searchRegex },
          { lastName: searchRegex },
          { email: searchRegex }
        ],
        _id: { $ne: currentUser._id }
      },
      'username firstName lastName email profilePicture friends'
    ).limit(10);

    const friendIds = (currentUser.friends || []).map(f => f.toString());

    const searchResults = users.map(user => ({
      _id: user._id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      profilePicture: user.profilePicture,
      displayName: user.firstName + ' ' + user.lastName,
      isFriend: friendIds.includes(user._id.toString())
    }));

    res.json({
      success: true,
      results: searchResults,
      count: searchResults.length
    });
  } catch (error) {
    console.error('Error searching users:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to search users'
    });
  }
});

// POST /api/personal/friends - Send friend request
router.post('/friends', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const auth0Subject = (req as any).user.auth0Subject;
    const { friendId } = req.body;

    if (!friendId) {
      return res.status(400).json({
        success: false,
        error: 'Friend ID is required'
      });
    }

    // Find current user by MongoDB ID first, then by Auth0 ID
    let user = await User.findById(userId);
    if (!user && auth0Subject) {
      user = await User.findOne({ auth0Id: auth0Subject });
    }

    // Always find friend by MongoDB ObjectId (friendId from request body should be ObjectId)
    let friend = await User.findById(friendId);

    if (!user || !friend) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    if (user._id.toString() === friendId) {
      return res.status(400).json({
        success: false,
        error: 'Cannot add yourself as friend'
      });
    }

    if (!user.friends) user.friends = [];
    if (!friend.friends) friend.friends = [];

    if (user.friends.some(f => f.toString() === friendId)) {
      return res.status(400).json({
        success: false,
        error: 'Already friends with this user'
      });
    }

    const friendObjectId = new mongoose.Types.ObjectId(friendId);
    user.friends.push(friendObjectId);
    friend.friends.push(user._id);

    await user.save();
    await friend.save();

    res.status(201).json({
      success: true,
      message: 'Friend added successfully',
      friend: {
        _id: friend._id,
        username: friend.username,
        firstName: friend.firstName,
        lastName: friend.lastName,
        email: friend.email,
        profilePicture: friend.profilePicture,
        displayName: friend.firstName + ' ' + friend.lastName
      }
    });
  } catch (error) {
    console.error('Error adding friend:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add friend'
    });
  }
});

// DELETE /api/personal/friends/:friendId - Remove friend
router.delete('/friends/:friendId', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const auth0Subject = (req as any).user.auth0Subject;
    const { friendId } = req.params;

    // Find current user by MongoDB ID first, then by Auth0 ID
    let user = await User.findById(userId);
    if (!user && auth0Subject) {
      user = await User.findOne({ auth0Id: auth0Subject });
    }

    const friend = await User.findById(friendId);

    if (!user || !friend) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    user.friends = (user.friends || []).filter(f => f.toString() !== friendId);
    friend.friends = (friend.friends || []).filter(f => f.toString() !== user._id.toString());

    await user.save();
    await friend.save();

    res.json({
      success: true,
      message: 'Friend removed successfully'
    });
  } catch (error) {
    console.error('Error removing friend:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to remove friend'
    });
  }
});

// Media preferences endpoints
// GET /api/personal/preferences - Get user's media preferences
router.get('/preferences', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    
    const user = await User.findById(userId).select('preferences');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      preferences: user.preferences || {
        favoriteGenres: [],
        favoriteMovies: [],
        favoriteShows: [],
        favoriteMusic: []
      }
    });
  } catch (error) {
    console.error('Error fetching preferences:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch preferences'
    });
  }
});

// PUT /api/personal/preferences - Update user's media preferences
router.put('/preferences', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { favoriteGenres, favoriteMovies, favoriteShows, favoriteMusic } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    if (!user.preferences) {
      user.preferences = {
        favoriteGenres: [],
        favoriteMovies: [],
        favoriteShows: [],
        favoriteMusic: []
      };
    }

    if (favoriteGenres) user.preferences.favoriteGenres = favoriteGenres;
    if (favoriteMovies) user.preferences.favoriteMovies = favoriteMovies;
    if (favoriteShows) user.preferences.favoriteShows = favoriteShows;
    if (favoriteMusic) user.preferences.favoriteMusic = favoriteMusic;

    await user.save();

    res.json({
      success: true,
      preferences: user.preferences,
      message: 'Preferences updated successfully'
    });
  } catch (error) {
    console.error('Error updating preferences:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update preferences'
    });
  }
});

// Watch party endpoints
// GET /api/personal/watch-parties - Get active watch parties
router.get('/watch-parties', authMiddleware, async (req: Request, res: Response) => {
  try {
    // This is a placeholder - in production, you'd fetch from a dedicated collection
    res.json({
      success: true,
      watchParties: [],
      message: 'No active watch parties'
    });
  } catch (error) {
    console.error('Error fetching watch parties:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch watch parties'
    });
  }
});

// POST /api/personal/watch-parties - Create watch party
router.post('/watch-parties', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { title, mediaType, mediaId, invitedFriends } = req.body;

    if (!title || !mediaType || !mediaId) {
      return res.status(400).json({
        success: false,
        error: 'Title, media type, and media ID are required'
      });
    }

    // Placeholder response - implement actual watch party logic with real-time updates
    const watchParty = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      mediaType,
      mediaId,
      host: userId,
      participants: [userId],
      invitedFriends: invitedFriends || [],
      startTime: new Date(),
      status: 'waiting'
    };

    res.status(201).json({
      success: true,
      watchParty,
      message: 'Watch party created successfully'
    });
  } catch (error) {
    console.error('Error creating watch party:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create watch party'
    });
  }
});

// Personal stats endpoint
// GET /api/personal/stats - Get user's personal stats
router.get('/stats', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      stats: {
        totalFriends: (user.friends || []).length,
        profileCompletion: user.bio ? 100 : 50,
        favoriteGenres: user.preferences?.favoriteGenres?.length || 0,
        moviesWatched: user.preferences?.favoriteMovies?.length || 0,
        showsWatched: user.preferences?.favoriteShows?.length || 0,
        musicTracks: user.preferences?.favoriteMusic?.length || 0
      }
    });
  } catch (error) {
    console.error('Error fetching personal stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch stats'
    });
  }
});

export default router;
