import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { User } from '../models/User';

const router = Router();

// GET /api/profile - Get current user's profile
router.get('/', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const auth0Subject = (req as any).user.auth0Subject;
    
    // Try to find user by MongoDB ID first, then by Auth0 ID
    let user = await User.findById(userId).select('-passwordHash') as any;
    
    if (!user && auth0Subject) {
      user = await User.findOne({ auth0Id: auth0Subject }).select('-passwordHash') as any;
    }
    
    // If user doesn't exist yet, create from Auth0 data
    if (!user && auth0Subject) {
      const userData = (req as any).user;

      const email = userData.email || `${auth0Subject}@example.com`;
      const username = email.includes('@') ? email.split('@')[0] : `user_${Date.now()}`;
      const fullName = userData.name || username;
      const nameParts = fullName.trim().split(' ').filter(Boolean);
      const firstName = nameParts[0] || 'User';
      const lastName = nameParts.slice(1).join(' ') || 'User';

      user = new User({
        auth0Id: auth0Subject,
        email,
        username,
        firstName,
        lastName,
        displayName: userData.name || username,
        profilePicture: userData.picture || null,
        coverPhoto: null,
        bio: '',
        location: '',
        passwordHash: '', // Empty for Auth0 users
      });
      await user.save();
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User profile not found'
      });
    }

    res.json({
      success: true,
      profile: {
        userId: user._id,
        auth0Id: user.auth0Id,
        email: user.email,
        username: user.username,
        name: `${user.firstName} ${user.lastName}`.trim(),
        displayName: user.displayName || user.username,
        profilePicture: user.profilePicture || null,
        coverPhoto: user.coverPhoto || null,
        bio: user.bio || '',
        location: user.location || '',
        friends: user.friends || [],
        joinDate: user.createdAt,
      }
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch profile'
    });
  }
});

// PUT /api/profile - Update current user's profile
router.put('/', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const auth0Subject = (req as any).user.auth0Subject;
    const { displayName, bio, location, profilePicture, coverPhoto } = req.body;

    // Find user by MongoDB ID or Auth0 ID
    let user = await User.findById(userId) as any;
    
    if (!user && auth0Subject) {
      user = await User.findOne({ auth0Id: auth0Subject }) as any;
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Update fields
    if (displayName !== undefined) user.displayName = displayName;
    if (bio !== undefined) user.bio = bio;
    if (location !== undefined) user.location = location;
    if (profilePicture !== undefined) user.profilePicture = profilePicture;
    if (coverPhoto !== undefined) user.coverPhoto = coverPhoto;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      profile: {
        userId: user._id,
        auth0Id: user.auth0Id,
        email: user.email,
        username: user.username,
        name: `${user.firstName} ${user.lastName}`.trim(),
        displayName: user.displayName || user.username,
        profilePicture: user.profilePicture || null,
        coverPhoto: user.coverPhoto || null,
        bio: user.bio || '',
        location: user.location || '',
        friends: user.friends || [],
        joinDate: user.createdAt,
      }
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update profile'
    });
  }
});

export default router;
