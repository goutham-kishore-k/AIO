# AIO² Frontend Components Documentation

## Overview
Comprehensive React components for consuming the AIO² backend APIs with full TypeScript support, responsive design, and smooth user experience.

## API Service Layers

### `src/services/workspace.service.ts`
Handles all workspace-related API calls.

**Interfaces:**
- `Milestone` - Milestone data model
- `Team` - Team data model
- `WorkspaceStats` - User workspace statistics
- `CreateMilestoneData` - Form data for creating milestones
- `CreateTeamData` - Form data for creating teams

**Available Methods:**
```typescript
// Milestones
milestoneAPI.getAll()
milestoneAPI.create(data)
milestoneAPI.update(id, data)
milestoneAPI.delete(id)

// Teams
teamAPI.getAll()
teamAPI.create(data)
teamAPI.update(id, data)
teamAPI.addMember(teamId, memberId)
teamAPI.removeMember(teamId, memberId)

// Stats
statsAPI.getWorkspaceStats()
```

### `src/services/personal.service.ts`
Handles all personal space API calls.

**Interfaces:**
- `Friend` - Friend data model
- `MediaPreferences` - User media preferences
- `WatchParty` - Watch party data model
- `PersonalStats` - User personal statistics

**Available Methods:**
```typescript
// Friends
friendsAPI.getAll()
friendsAPI.add(friendId)
friendsAPI.remove(friendId)

// Preferences
preferencesAPI.get()
preferencesAPI.update(preferences)

// Watch Parties
watchPartiesAPI.getAll()
watchPartiesAPI.create(data)

// Stats
personalStatsAPI.getStats()
```

---

## Components

### Workspace Components

#### `MilestoneList.tsx`
Displays a list of user's milestones with status management and delete functionality.

**Features:**
- Load and display all milestones
- Change milestone status (pending → in-progress → completed)
- Delete milestones
- Real-time loading states
- Error handling

**Props:** None

**Usage:**
```tsx
import { MilestoneList } from '../components/MilestoneList'

<MilestoneList />
```

#### `MilestoneForm.tsx`
Form component for creating new milestones.

**Features:**
- Create new milestones with title, description, target date, and points
- Form validation
- Success/error messages
- Loading states
- Modal/inline form support

**Props:**
```typescript
interface MilestoneFormProps {
  onSuccess?: () => void    // Called when milestone created
  onClose?: () => void      // Called when form closes
}
```

**Usage:**
```tsx
import { MilestoneForm } from '../components/MilestoneForm'

<MilestoneForm 
  onSuccess={handleSuccess}
  onClose={handleClose}
/>
```

### Personal Space Components

#### `FriendsList.tsx`
Displays and manages user's friend list.

**Features:**
- Display all friends
- Add new friends by user ID
- Remove friends with confirmation
- Error handling and loading states
- Friend count tracking

**Props:** None

**Usage:**
```tsx
import { FriendsList } from '../components/FriendsList'

<FriendsList />
```

#### `LogoutButton.tsx`
Auth0 logout button integrated with NavBar.

**Features:**
- Logout with Auth0
- Return to home after logout
- Styled for NavBar integration
- Accessible button design

**Props:**
```typescript
interface LogoutButtonProps {
  className?: string  // Custom CSS classes
}
```

**Usage:**
```tsx
import { LogoutButton } from '../components/LogoutButton'

<LogoutButton />
```

---

## Pages

### `WorkspacePage.tsx`
Main workspace buddy interface.

**Features:**
- Display user's milestones
- Create new milestones with inline form
- Toggle milestone form visibility
- Responsive layout

**Components Used:**
- `MilestoneForm`
- `MilestoneList`
- `AuthenticationGuard` (protected route)

### `PersonalPage.tsx`
Main personal buddy interface with tabs.

**Features:**
- Tab-based navigation (Friends, Movies, Music, Watch Together)
- Friends list management
- Coming soon placeholders for other features
- Responsive tab design

**Components Used:**
- `FriendsList`
- `AuthenticationGuard` (protected route)

---

## Styling

### CSS Files

#### `workspace.css`
Comprehensive styling for workspace components.
- Milestone cards with gradient backgrounds
- Form styling and validation
- Responsive grid layouts
- Status-based card theming
- Team management cards
- Points and badges displays

#### `personal.css`
Styling for personal space components.
- Friends list cards
- Media preferences forms
- Watch party cards
- Statistics displays
- Tag-based filtering
- Responsive layouts

#### `theme.css`
Global theme and component styling.
- Navigation bar
- Logout button styles
- Tab navigation
- Page layouts
- Loading states
- Animations
- Responsive design utilities

---

## Component Composition Example

### Workspace Buddy Integration

```tsx
// WorkspacePage.tsx
<AuthenticationGuard>
  <div className="workspace-container">
    <h1>💼 Workspace Buddy</h1>
    
    <button onClick={() => setShowMilestoneForm(!showMilestoneForm)}>
      Create Milestone
    </button>
    
    {showMilestoneForm && (
      <MilestoneForm 
        onSuccess={handleMilestoneCreated}
        onClose={() => setShowMilestoneForm(false)}
      />
    )}
    
    <MilestoneList key={refreshKey} />
  </div>
</AuthenticationGuard>
```

### Personal Space Integration

```tsx
// PersonalPage.tsx
<AuthenticationGuard>
  <div className="personal-container">
    <h1>👥 Personal Buddy</h1>
    
    <div className="personal-tabs">
      <button onClick={() => setActiveTab('friends')}>Friends</button>
      <button onClick={() => setActiveTab('movies')}>Movies</button>
    </div>
    
    {activeTab === 'friends' && <FriendsList />}
    {activeTab === 'movies' && <MoviesBrowser />}
  </div>
</AuthenticationGuard>
```

---

## Data Flow

### Create Milestone Flow
1. User fills `MilestoneForm`
2. Form validates input
3. Submits to `milestoneAPI.create()`
4. API call to backend `POST /api/workspace/milestones`
5. Success: Display confirmation, trigger `onSuccess` callback
6. Refresh `MilestoneList` component
7. New milestone appears in list

### Add Friend Flow
1. User enters friend ID in `FriendsList` input
2. Click "Add Friend" button
3. Submit to `friendsAPI.add(friendId)`
4. API call to backend `POST /api/personal/friends`
5. Success: Update local friends list
6. Display new friend in grid
7. Error: Show error message

---

## Error Handling

All components implement consistent error handling:

```typescript
try {
  // API call
} catch (err: any) {
  const errorMessage = err.response?.data?.error || 'Default error message'
  setError(errorMessage)
}
```

Error messages are displayed in `.error-message` elements with red styling.

---

## Loading States

Components show loading indicators during data fetching:

```tsx
if (loading) {
  return <div className="page-loader"><div className="loader"></div></div>
}
```

Forms disable submit buttons during submission:

```tsx
<button disabled={loading}>
  {loading ? 'Creating...' : 'Create Milestone'}
</button>
```

---

## Future Enhancements

- [ ] Team management UI components
- [ ] Media preferences form
- [ ] Watch party creation form
- [ ] Statistics dashboard
- [ ] Search and filtering
- [ ] Pagination for large lists
- [ ] Real-time updates with Socket.io
- [ ] Offline support with service workers
- [ ] Advanced animations
- [ ] Mobile-optimized responsive design

---

## Testing Components

### Manual Testing Checklist

**Workspace Components:**
- [ ] Load milestones list
- [ ] Create new milestone
- [ ] Update milestone status
- [ ] Delete milestone
- [ ] Form validation
- [ ] Error messages
- [ ] Loading states

**Personal Components:**
- [ ] Load friends list
- [ ] Add friend
- [ ] Remove friend
- [ ] Tab navigation
- [ ] Empty states
- [ ] Error handling

**Navigation:**
- [ ] Logout button visible when authenticated
- [ ] Logout redirects to home
- [ ] Login button visible when not authenticated
- [ ] Profile link available
- [ ] Navigation links work

---

## Component Best Practices

1. **Use TypeScript** - All components have full type safety
2. **Error Handling** - Always catch and display API errors
3. **Loading States** - Disable buttons and show spinners
4. **Responsive Design** - Test on mobile and desktop
5. **Accessibility** - Use semantic HTML and proper labels
6. **Performance** - Use React.memo for expensive components
7. **State Management** - Keep component state minimal
8. **Keys in Lists** - Always use unique keys for list items
9. **Cleanup** - Use useEffect cleanup for subscriptions
10. **Comments** - Document complex logic

---

**Last Updated**: December 10, 2025  
**Status**: Production Ready
