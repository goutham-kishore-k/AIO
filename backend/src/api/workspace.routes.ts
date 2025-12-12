import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { Milestone } from '../models/Milestone';
import { Team } from '../models/Team';
import { User } from '../models/User';

const router = Router();

// Milestone endpoints
// GET /api/workspace/milestones - Get all user's milestones
router.get('/milestones', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    
    const milestones = await Milestone.find({ userId }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      milestones,
      count: milestones.length
    });
  } catch (error) {
    console.error('Error fetching milestones:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch milestones'
    });
  }
});

// POST /api/workspace/milestones - Create new milestone
router.post('/milestones', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { title, description, targetDate, pointsReward } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        error: 'Title is required'
      });
    }

    const milestone = new Milestone({
      userId,
      title,
      description: description || '',
      targetDate: targetDate ? new Date(targetDate) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      pointsReward: pointsReward || 100,
      status: 'pending'
    });

    await milestone.save();

    res.status(201).json({
      success: true,
      milestone,
      message: 'Milestone created successfully'
    });
  } catch (error) {
    console.error('Error creating milestone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create milestone'
    });
  }
});

// PUT /api/workspace/milestones/:id - Update milestone
router.put('/milestones/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;
    const { title, description, targetDate, status, pointsReward } = req.body;

    const milestone = await Milestone.findById(id);

    if (!milestone) {
      return res.status(404).json({
        success: false,
        error: 'Milestone not found'
      });
    }

    if (milestone.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized to update this milestone'
      });
    }

    if (title) milestone.title = title;
    if (description) milestone.description = description;
    if (targetDate) milestone.targetDate = new Date(targetDate);
    if (status) milestone.status = status;
    if (pointsReward) milestone.pointsReward = pointsReward;

    await milestone.save();

    res.json({
      success: true,
      milestone,
      message: 'Milestone updated successfully'
    });
  } catch (error) {
    console.error('Error updating milestone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update milestone'
    });
  }
});

// DELETE /api/workspace/milestones/:id - Delete milestone
router.delete('/milestones/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const milestone = await Milestone.findById(id);

    if (!milestone) {
      return res.status(404).json({
        success: false,
        error: 'Milestone not found'
      });
    }

    if (milestone.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized to delete this milestone'
      });
    }

    await Milestone.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Milestone deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting milestone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete milestone'
    });
  }
});

// Team endpoints
// GET /api/workspace/teams - Get all user's teams
router.get('/teams', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    
    const teams = await Team.find({
      $or: [
        { leaderId: userId },
        { members: userId }
      ]
    }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      teams,
      count: teams.length
    });
  } catch (error) {
    console.error('Error fetching teams:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch teams'
    });
  }
});

// POST /api/workspace/teams - Create new team
router.post('/teams', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        error: 'Team name is required'
      });
    }

    const team = new Team({
      name,
      description: description || '',
      leaderId: userId,
      members: [userId]
    });

    await team.save();

    res.status(201).json({
      success: true,
      team,
      message: 'Team created successfully'
    });
  } catch (error) {
    console.error('Error creating team:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create team'
    });
  }
});

// PUT /api/workspace/teams/:id - Update team
router.put('/teams/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;
    const { name, description } = req.body;

    const team = await Team.findById(id);

    if (!team) {
      return res.status(404).json({
        success: false,
        error: 'Team not found'
      });
    }

    if (team.leaderId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Only team leader can update team'
      });
    }

    if (name) team.name = name;
    if (description) team.description = description;

    await team.save();

    res.json({
      success: true,
      team,
      message: 'Team updated successfully'
    });
  } catch (error) {
    console.error('Error updating team:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update team'
    });
  }
});

// POST /api/workspace/teams/:id/members - Add member to team
router.post('/teams/:id/members', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;
    const { memberId } = req.body;

    const team = await Team.findById(id);

    if (!team) {
      return res.status(404).json({
        success: false,
        error: 'Team not found'
      });
    }

    if (team.leaderId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Only team leader can add members'
      });
    }

    if (team.members.includes(memberId)) {
      return res.status(400).json({
        success: false,
        error: 'Member already in team'
      });
    }

    team.members.push(memberId);
    await team.save();

    res.json({
      success: true,
      team,
      message: 'Member added to team'
    });
  } catch (error) {
    console.error('Error adding member:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add member'
    });
  }
});

// DELETE /api/workspace/teams/:id/members/:memberId - Remove member from team
router.delete('/teams/:id/members/:memberId', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id, memberId } = req.params;

    const team = await Team.findById(id);

    if (!team) {
      return res.status(404).json({
        success: false,
        error: 'Team not found'
      });
    }

    if (team.leaderId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Only team leader can remove members'
      });
    }

    team.members = team.members.filter(m => m.toString() !== memberId);
    await team.save();

    res.json({
      success: true,
      team,
      message: 'Member removed from team'
    });
  } catch (error) {
    console.error('Error removing member:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to remove member'
    });
  }
});

// User stats endpoint
// GET /api/workspace/stats - Get user workspace stats
router.get('/stats', authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    
    const milestones = await Milestone.find({ userId });
    const teams = await Team.find({
      $or: [
        { leaderId: userId },
        { members: userId }
      ]
    });

    const completedMilestones = milestones.filter(m => m.status === 'completed').length;
    const totalPoints = milestones
      .filter(m => m.status === 'completed')
      .reduce((sum, m) => sum + m.pointsReward, 0);

    res.json({
      success: true,
      stats: {
        totalMilestones: milestones.length,
        completedMilestones,
        pendingMilestones: milestones.filter(m => m.status === 'pending').length,
        inProgressMilestones: milestones.filter(m => m.status === 'in-progress').length,
        totalPoints,
        totalTeams: teams.length,
        teamsMemberOf: teams.filter(t => t.members.includes(userId)).length,
        teamsLeading: teams.filter(t => t.leaderId.toString() === userId).length
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch stats'
    });
  }
});

export default router;
