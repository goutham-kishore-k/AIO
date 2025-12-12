import axios from 'axios';

const API_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';

export const personalAPI = axios.create({
  baseURL: `${API_URL}/personal`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
personalAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor to log errors
personalAPI.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    } else if (error.request) {
      console.error('No response received');
    }
    return Promise.reject(error);
  }
);

// Friends interfaces
export interface Friend {
  _id: string;
  username: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  profilePicture?: string;
}

// Media Preferences interface
export interface MediaPreferences {
  favoriteGenres: string[];
  favoriteMovies: string[];
  favoriteShows: string[];
  favoriteMusic: string[];
}

// Watch Party interface
export interface WatchParty {
  id: string;
  title: string;
  mediaType: 'movie' | 'show' | 'music';
  mediaId: string;
  host: string;
  participants: string[];
  invitedFriends: string[];
  startTime: string;
  status: 'waiting' | 'live' | 'ended';
}

// Personal Stats interface
export interface PersonalStats {
  totalFriends: number;
  profileCompletion: number;
  favoriteGenres: number;
  moviesWatched: number;
  showsWatched: number;
  musicTracks: number;
}

// Friends API Methods
export const friendsAPI = {
  getAll: () => personalAPI.get<{ friends: Friend[] }>('/friends'),
  
  add: (friendId: string) =>
    personalAPI.post<{ message: string; friend: Friend }>('/friends', { friendId }),
  
  remove: (friendId: string) =>
    personalAPI.delete<{ message: string }>(`/friends/${friendId}`),
  
  search: (query: string) =>
    personalAPI.get<{ results: (Friend & { isFriend: boolean })[]; count: number }>(`/friends/search/${query}`),
};

// Media Preferences API Methods
export const preferencesAPI = {
  get: () =>
    personalAPI.get<{ preferences: MediaPreferences }>('/preferences'),
  
  update: (preferences: Partial<MediaPreferences>) =>
    personalAPI.put<{ preferences: MediaPreferences; message: string }>(
      '/preferences',
      preferences
    ),
};

// Watch Parties API Methods
export const watchPartiesAPI = {
  getAll: () =>
    personalAPI.get<{ watchParties: WatchParty[] }>('/watch-parties'),
  
  create: (data: {
    title: string;
    mediaType: string;
    mediaId: string;
    invitedFriends?: string[];
  }) =>
    personalAPI.post<{ watchParty: WatchParty; message: string }>(
      '/watch-parties',
      data
    ),
};

// Personal Stats API Method
export const personalStatsAPI = {
  getStats: () =>
    personalAPI.get<{ stats: PersonalStats }>('/stats'),
};

export default {
  friendsAPI,
  preferencesAPI,
  watchPartiesAPI,
  personalStatsAPI,
};
