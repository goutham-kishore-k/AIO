import axios from 'axios';

const API_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';

export const workspaceAPI = axios.create({
  baseURL: `${API_URL}/workspace`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
workspaceAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Milestone interfaces
export interface Milestone {
  _id: string;
  userId: string;
  title: string;
  description: string;
  targetDate: string;
  status: 'pending' | 'in-progress' | 'completed';
  pointsReward: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMilestoneData {
  title: string;
  description?: string;
  targetDate?: string;
  pointsReward?: number;
}

export interface UpdateMilestoneData {
  title?: string;
  description?: string;
  targetDate?: string;
  status?: string;
  pointsReward?: number;
}

// Team interfaces
export interface Team {
  _id: string;
  name: string;
  description: string;
  leaderId: string;
  members: string[];
  createdAt: string;
}

export interface CreateTeamData {
  name: string;
  description?: string;
}

export interface UpdateTeamData {
  name?: string;
  description?: string;
}

// Workspace Stats interface
export interface WorkspaceStats {
  totalMilestones: number;
  completedMilestones: number;
  pendingMilestones: number;
  inProgressMilestones: number;
  totalPoints: number;
  totalTeams: number;
  teamsMemberOf: number;
  teamsLeading: number;
}

// Milestone API Methods
export const milestoneAPI = {
  getAll: () => workspaceAPI.get<{ milestones: Milestone[] }>('/milestones'),
  
  create: (data: CreateMilestoneData) =>
    workspaceAPI.post<{ milestone: Milestone; message: string }>('/milestones', data),
  
  update: (id: string, data: UpdateMilestoneData) =>
    workspaceAPI.put<{ milestone: Milestone; message: string }>(`/milestones/${id}`, data),
  
  delete: (id: string) =>
    workspaceAPI.delete<{ message: string }>(`/milestones/${id}`),
};

// Team API Methods
export const teamAPI = {
  getAll: () => workspaceAPI.get<{ teams: Team[] }>('/teams'),
  
  create: (data: CreateTeamData) =>
    workspaceAPI.post<{ team: Team; message: string }>('/teams', data),
  
  update: (id: string, data: UpdateTeamData) =>
    workspaceAPI.put<{ team: Team; message: string }>(`/teams/${id}`, data),
  
  addMember: (teamId: string, memberId: string) =>
    workspaceAPI.post<{ team: Team; message: string }>(`/teams/${teamId}/members`, {
      memberId,
    }),
  
  removeMember: (teamId: string, memberId: string) =>
    workspaceAPI.delete<{ team: Team; message: string }>(
      `/teams/${teamId}/members/${memberId}`
    ),
};

// Stats API Method
export const statsAPI = {
  getWorkspaceStats: () =>
    workspaceAPI.get<{ stats: WorkspaceStats }>('/stats'),
};

export default {
  milestoneAPI,
  teamAPI,
  statsAPI,
};
