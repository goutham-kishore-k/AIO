# AIO² Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints (except `/auth`) require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### `POST /auth/register`
Register a new user.

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "username": "john_doe",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe"
  },
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token"
}
```

### `POST /auth/login`
Login with credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token"
}
```

### `POST /auth/refresh`
Refresh access token.

**Request Body:**
```json
{
  "refreshToken": "refresh_token"
}
```

### `GET /auth/verify`
Verify current token.

**Response (200):**
```json
{
  "valid": true,
  "user": {
    "userId": "user_id",
    "email": "john@example.com",
    "username": "john_doe"
  }
}
```

---

## Workspace Endpoints

### Milestones

#### `GET /workspace/milestones`
Get all user's milestones.

**Response (200):**
```json
{
  "success": true,
  "milestones": [
    {
      "_id": "milestone_id",
      "userId": "user_id",
      "title": "Complete Project",
      "description": "Finish the AIO² project",
      "targetDate": "2025-03-31T00:00:00Z",
      "status": "in-progress",
      "pointsReward": 150,
      "createdAt": "2025-12-10T12:00:00Z",
      "updatedAt": "2025-12-10T12:00:00Z"
    }
  ],
  "count": 1
}
```

#### `POST /workspace/milestones`
Create a new milestone.

**Request Body:**
```json
{
  "title": "Complete Project",
  "description": "Finish the AIO² project",
  "targetDate": "2025-03-31",
  "pointsReward": 150
}
```

**Response (201):**
```json
{
  "success": true,
  "milestone": { ... },
  "message": "Milestone created successfully"
}
```

#### `PUT /workspace/milestones/:id`
Update a milestone.

**Request Body:**
```json
{
  "title": "Complete Project v2",
  "status": "completed",
  "pointsReward": 200
}
```

#### `DELETE /workspace/milestones/:id`
Delete a milestone.

**Response (200):**
```json
{
  "success": true,
  "message": "Milestone deleted successfully"
}
```

### Teams

#### `GET /workspace/teams`
Get all user's teams.

**Response (200):**
```json
{
  "success": true,
  "teams": [
    {
      "_id": "team_id",
      "name": "Dev Team",
      "description": "Development team for AIO²",
      "leaderId": "user_id",
      "members": ["user_id1", "user_id2"],
      "createdAt": "2025-12-10T12:00:00Z"
    }
  ],
  "count": 1
}
```

#### `POST /workspace/teams`
Create a new team.

**Request Body:**
```json
{
  "name": "Dev Team",
  "description": "Development team for AIO²"
}
```

#### `PUT /workspace/teams/:id`
Update team details.

**Request Body:**
```json
{
  "name": "Dev Team v2",
  "description": "Updated description"
}
```

#### `POST /workspace/teams/:id/members`
Add a member to team.

**Request Body:**
```json
{
  "memberId": "user_id_to_add"
}
```

#### `DELETE /workspace/teams/:id/members/:memberId`
Remove a member from team.

### Workspace Stats

#### `GET /workspace/stats`
Get user's workspace statistics.

**Response (200):**
```json
{
  "success": true,
  "stats": {
    "totalMilestones": 5,
    "completedMilestones": 2,
    "pendingMilestones": 1,
    "inProgressMilestones": 2,
    "totalPoints": 350,
    "totalTeams": 2,
    "teamsMemberOf": 1,
    "teamsLeading": 1
  }
}
```

---

## Personal Space Endpoints

### Friends

#### `GET /personal/friends`
Get user's friends list.

**Response (200):**
```json
{
  "success": true,
  "friends": ["user_id1", "user_id2"],
  "count": 2
}
```

#### `POST /personal/friends`
Add a friend.

**Request Body:**
```json
{
  "friendId": "user_id_to_add"
}
```

#### `DELETE /personal/friends/:friendId`
Remove a friend.

### Media Preferences

#### `GET /personal/preferences`
Get user's media preferences.

**Response (200):**
```json
{
  "success": true,
  "preferences": {
    "favoriteGenres": ["Action", "Comedy"],
    "favoriteMovies": ["Movie1", "Movie2"],
    "favoriteShows": ["Show1", "Show2"],
    "favoriteMusic": ["Artist1", "Artist2"]
  }
}
```

#### `PUT /personal/preferences`
Update media preferences.

**Request Body:**
```json
{
  "favoriteGenres": ["Action", "Comedy", "Drama"],
  "favoriteMovies": ["Inception", "The Dark Knight"],
  "favoriteShows": ["Breaking Bad"],
  "favoriteMusic": ["The Weeknd", "Dua Lipa"]
}
```

### Watch Parties

#### `GET /personal/watch-parties`
Get active watch parties.

#### `POST /personal/watch-parties`
Create a watch party.

**Request Body:**
```json
{
  "title": "Movie Night",
  "mediaType": "movie",
  "mediaId": "inception_2010",
  "invitedFriends": ["user_id1", "user_id2"]
}
```

### Personal Stats

#### `GET /personal/stats`
Get user's personal statistics.

**Response (200):**
```json
{
  "success": true,
  "stats": {
    "totalFriends": 5,
    "profileCompletion": 100,
    "favoriteGenres": 3,
    "moviesWatched": 15,
    "showsWatched": 8,
    "musicTracks": 42
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Title is required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "Unauthorized to perform this action"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Failed to process request"
}
```

---

## Testing the API

### Using cURL

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"SecurePass123!"}'
```

**Create Milestone:**
```bash
curl -X POST http://localhost:5000/api/workspace/milestones \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Milestone","description":"Test","pointsReward":100}'
```

**Get Milestones:**
```bash
curl -X GET http://localhost:5000/api/workspace/milestones \
  -H "Authorization: Bearer <token>"
```

### Using Postman

1. Set up Auth0 token in Authorization (Bearer Token)
2. Import the endpoints listed above
3. Test each endpoint with sample data
4. Verify responses match the documentation

---

## Future Enhancements

- [ ] AI insights and recommendations
- [ ] Real-time notifications with Socket.io
- [ ] Advanced search and filtering
- [ ] Analytics and reporting
- [ ] Integrations with external services
- [ ] Mobile app support
