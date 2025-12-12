import axios from 'axios';

const API_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';

export const profileAPI = axios.create({
  baseURL: `${API_URL}/profile`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
profileAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Profile interfaces
export interface UserProfile {
  userId: string;
  auth0Id?: string;
  email: string;
  username: string;
  name: string;
  displayName?: string;
  profilePicture?: string | null;
  coverPhoto?: string | null;
  bio?: string;
  location?: string;
  friends: string[];
  joinDate?: string;
  milestones?: number;
  points?: number;
}

export interface UpdateProfileData {
  displayName?: string;
  bio?: string;
  location?: string;
  profilePicture?: string;
  coverPhoto?: string;
}

// Profile API Methods
export const profileService = {
  get: () => profileAPI.get<{ success: boolean; profile: UserProfile }>('/'),
  
  update: (data: UpdateProfileData) =>
    profileAPI.put<{ success: boolean; message: string; profile: UserProfile }>('/', data),
};
