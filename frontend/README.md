# AIO² Frontend - User Guide

## 🚀 Quick Start

### Start Development Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev
# Expected: "✅ MongoDB connected" + "🚀 Backend running on http://localhost:5000"

# Terminal 2 - Frontend
cd frontend
npm run dev
# Expected: "VITE ready on http://localhost:4041"
```

### Access the Application
```
http://localhost:4041
```

---

## 🎯 Features Guide

### 💼 Workspace Buddy

Your personal productivity assistant where you can:

#### Create Milestones
1. Click **"Create Milestone"** button
2. Enter milestone details:
   - **Title** *(required)* - Your goal name
   - **Description** - What you want to accomplish
   - **Target Date** - When you want to complete it
   - **Points** - Reward points (10-1000)
3. Click **"Create Milestone"**
4. See it instantly in your list!

#### Manage Milestones
- **Change Status**: Use dropdown to set `Pending` → `In Progress` → `Completed`
- **Delete**: Click trash icon (with confirmation)
- **Track Progress**: See all your milestones at a glance
- **Points Earned**: Completed milestones = points!

#### Example Milestones
```
📌 Learn TypeScript
   Status: In Progress | Points: 150 | Due: Dec 31

📌 Build REST API
   Status: Completed | Points: 200 | Due: Dec 25

📌 Deploy to Vercel
   Status: Pending | Points: 100 | Due: Jan 15
```

### 👥 Personal Buddy

Your social hub for friends and entertainment:

#### Friends Management
1. Go to **Personal** → **Friends** tab
2. **Add Friend**: Enter their user ID and click "Add Friend"
3. **View Friends**: See your complete friends list
4. **Remove Friend**: Click trash icon to remove (with confirmation)

#### Media Preferences *(Coming Soon)*
- Store your favorite movie genres
- Save favorite movies and shows
- Track music preferences
- Get recommendations

#### Watch Together *(Coming Soon)*
- Create watch parties with friends
- Watch movies/shows in sync
- Real-time chat during viewing
- Pause/play together

### 👤 Profile

View and manage your profile:
- See your Auth0 profile picture
- View email address
- Bio and personal information
- Account settings
- Verification status

---

## 🔐 Authentication

### Login
1. Click **"Log In"** button on homepage
2. Enter your Auth0 credentials
3. Authorize the application
4. Redirected to Dashboard

### Logout
1. Click **"Log Out"** button in top-right
2. Confirmed logout from Auth0
3. Redirected to homepage
4. All data saved securely

### Security Features
- JWT tokens with 7-day expiration
- Refresh tokens for session management
- Auth0 enterprise security
- Secure token storage

---

## 📊 Dashboard

Main dashboard shows:
- **Quick Stats**: Overview of your activity
- **Recent Milestones**: Latest goals
- **Achievements**: Earned badges
- **Activity Feed**: Recent updates

---

## 🎨 UI/UX Features

### Dark Theme
- Eye-friendly dark interface
- Purple gradient accents
- High contrast for accessibility
- Reduced eye strain

### Responsive Design
- Works on desktop, tablet, mobile
- Touch-friendly buttons
- Adaptable layouts
- Fast on all devices

### Smooth Interactions
- Loading spinners during data fetch
- Success/error messages
- Hover effects and transitions
- Confirmation dialogs for deletions

### Accessibility
- Keyboard navigation
- Screen reader support
- Color contrast compliance
- ARIA labels

---

## 🛠️ Troubleshooting

### "Blank Page" Issue
1. Clear browser cache (Ctrl+Shift+Delete)
2. Clear localStorage:
   ```javascript
   localStorage.clear()
   ```
3. Refresh page (F5)
4. Check browser console for errors (F12)

### "Authentication Error" Issue
1. Ensure you're logged in
2. Check token in browser:
   ```javascript
   localStorage.getItem('accessToken')
   ```
3. If missing, logout and login again
4. Check Auth0 callback URL matches `http://localhost:4041/callback`

### "Failed to Load Milestones" Issue
1. Verify backend is running: `http://localhost:5000/api/health`
2. Check MongoDB connection (should see "✅ MongoDB connected")
3. Check browser console for specific error
4. Verify token is valid and not expired

### API Connection Issues
1. Check backend is running on port 5000
2. Verify CORS is configured (should allow 4041)
3. Check network tab in DevTools (F12)
4. Ensure API_URL is correctly set in `.env.local`

---

## 📱 Mobile Usage

### Optimized for Mobile
- Responsive grid layouts
- Touch-friendly buttons (40px minimum)
- Readable font sizes
- Bottom navigation ready

### Mobile Tips
- Use landscape mode for better view
- Touch and hold for contextual menu
- Swipe to navigate between tabs
- Double-tap to zoom

---

## 🔄 Data Sync

### Real-time Updates
Currently, pages refresh manually:
1. Create/update milestone
2. Auto-refresh your list
3. See changes immediately

### Future: Real-time Sync
- Socket.io integration (planned)
- Live notifications
- Multi-tab sync
- Offline support

---

## ⌨️ Keyboard Shortcuts

*(Future Feature)*

```
Ctrl + M  →  Create new milestone
Ctrl + F  →  Focus friends search
Ctrl + /  →  Show shortcuts
Esc       →  Close modals
Tab       →  Navigate form fields
Enter     →  Submit form
```

---

## 🌐 Browser DevTools Tips

### Check API Calls
1. Open DevTools (F12)
2. Go to **Network** tab
3. Look for requests to `/api/workspace/*` and `/api/personal/*`
4. Check request headers for `Authorization: Bearer <token>`
5. Check response for data

### Debug State
1. Open DevTools **Console**
2. Check localStorage:
   ```javascript
   // View token
   localStorage.getItem('accessToken')
   
   // View all data
   console.log(localStorage)
   
   // Clear data
   localStorage.clear()
   ```

### Monitor Performance
1. Go to **Performance** tab
2. Click Record
3. Perform action (create milestone)
4. Stop recording
5. Analyze performance metrics

---

## 📖 API Documentation

For developers building with AIO² APIs:

See `/docs/API.md` for:
- All endpoint specifications
- Request/response examples
- Error codes
- Testing instructions

---

## 🚀 Advanced Features

### Coming Soon
- Real-time notifications
- Search and filtering
- Advanced analytics
- AI-powered insights
- Watch parties
- Media integration

### Future Roadmap
- Mobile app (React Native)
- Desktop app (Electron)
- CLI tool
- API documentation
- Developer SDK
- Plugin system

---

## 📞 Support

### Having Issues?

1. **Check Documentation**: `/docs/` folder
2. **View Browser Console**: F12 → Console tab
3. **Check Network Requests**: F12 → Network tab
4. **Review Logs**: Backend terminal for errors
5. **Clear Cache**: Ctrl+Shift+Delete

### Common Solutions

| Issue | Solution |
|-------|----------|
| Login fails | Clear cookies, try incognito mode |
| Blank page | Clear localStorage, refresh |
| Milestones don't load | Check backend running |
| Button disabled | Check token in localStorage |
| API errors | Check backend console |

---

## 🎓 Learning Resources

### Understanding the Code
- `src/components/` - React components
- `src/pages/` - Page components
- `src/services/` - API service layers
- `src/styles/` - CSS stylesheets

### Key Files to Know
- `src/App.tsx` - Main app component
- `src/main.tsx` - Entry point
- `vite.config.ts` - Build configuration
- `package.json` - Dependencies

### Component Patterns
```tsx
// Fetching data
const [data, setData] = useState<Type[]>([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  loadData()
}, [])

// Handling errors
try {
  const response = await api.get()
  setData(response.data)
} catch (err) {
  setError(err.message)
}
```

---

## 💡 Tips & Tricks

### Productivity
- Create milestones for all goals
- Break big goals into smaller milestones
- Update status regularly
- Review completed milestones

### Social
- Add friends to collaborate
- Create shared milestones
- Use watch parties for team bonding
- Share achievements

### Performance
- Don't create too many milestones at once
- Archive old milestones (future feature)
- Clear browser cache monthly
- Keep token fresh (7-day expiration)

---

## 🔒 Privacy & Security

### Data Protection
- All data encrypted in transit (HTTPS)
- Passwords hashed with bcrypt
- JWT tokens with expiration
- Auth0 enterprise security

### What's Stored Locally
- Access token (browser localStorage)
- Refresh token (secure storage)
- User preferences (localStorage)

### What's on Server
- User profile (MongoDB)
- Milestones (MongoDB)
- Friends list (MongoDB)
- Preferences (MongoDB)

### You Can Delete
1. Account: Contact admin
2. Data: Through settings (future feature)
3. Cookies: Browser settings

---

## 📈 Usage Statistics

Track your productivity:
```
Total Milestones: 15
Completed: 10
In Progress: 3
Pending: 2
Total Points Earned: 1,450

Friends: 8
Favorite Genres: 5
Movies Watched: 23
Shows Watched: 12
```

---

## 🎉 Getting Started Checklist

- [ ] Login with Auth0
- [ ] View dashboard
- [ ] Create your first milestone
- [ ] Update milestone status
- [ ] Add a friend
- [ ] Explore personal space
- [ ] Check your profile
- [ ] Review documentation
- [ ] Test on mobile
- [ ] Share feedback!

---

## 📝 Feedback

Help us improve:
1. Found a bug? 
2. Have a feature idea?
3. UX improvement suggestion?
4. Documentation unclear?

**Let us know!**

---

**Last Updated**: December 10, 2025  
**Version**: 1.0.0  
**Status**: ✅ Production Ready

🌟 **Welcome to AIO² - Your Personal AI Operator!**
