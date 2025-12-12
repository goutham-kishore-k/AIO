# AIO² (AIO Square) - All-In-One Artificial Intelligence Operator

A comprehensive cloud platform combining workspace productivity with social leisure features, powered by AI insights.

## 🎯 Project Overview

AIO² is a dual-ecosystem platform designed to maximize user productivity and social engagement:

### 💼 Workspace Buddy
- **Goal Setting & Milestones**: Track professional objectives
- **Points & Rewards System**: Earn points for achieving milestones
- **Badges & Achievements**: Unlock and showcase badges on your profile
- **AI Operator Monitoring**: Real-time activity tracking with daily summaries
- **AI-Powered Feedback**: Pros/cons analysis with user-suggested improvements
- **Shareable Insights**: Solutions that work can be shared across the user community
- **Team Management**: Form teams, allocate tasks and points as team leader

### 👥 Personal Buddy
- **Social Integration**: Connect with friends circles
- **Entertainment Hub**: Movies, series, music integration
- **Watch Together**: Real-time co-viewing experiences
- **Activity Tracking**: Share what you're watching/listening to

## 📁 Project Structure

```
AIO/
├── backend/
│   ├── src/
│   │   ├── api/              # API route handlers
│   │   ├── models/           # Database schemas
│   │   ├── services/         # Business logic
│   │   ├── middleware/       # Express middleware
│   │   ├── utils/            # Helper functions
│   │   ├── config/           # Configuration files
│   │   ├── security/         # Encryption & auth
│   │   └── ai-engine/        # AI operator logic
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable components
│   │   ├── services/         # API clients
│   │   ├── styles/           # CSS/styling
│   │   └── utils/            # Helper functions
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── docs/                      # Documentation
├── .github/workflows/         # CI/CD pipelines
└── README.md
```

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB
- **Real-time**: Socket.io
- **Authentication**: JWT + bcrypt
- **Security**: AES-256 encryption
- **AI Integration**: GPT-4/LLM APIs

### Frontend
- **Library**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Routing**: React Router v6
- **State Management**: Zustand
- **Real-time**: Socket.io Client
- **HTTP Client**: Axios

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB 6+
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

The backend will start on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

## 📋 Key Features (Roadmap)

### Phase 1 (MVP)
- [ ] User authentication & registration
- [ ] User profiles with bio
- [ ] Workspace dashboard
- [ ] Milestone creation & tracking
- [ ] Points system (basic)
- [ ] AI daily summary generation
- [ ] Personal space basics
- [ ] Friends circle formation

### Phase 2
- [ ] Badge system with showcase
- [ ] Team formation & management
- [ ] Advanced AI insights with user feedback
- [ ] Movie/series integration
- [ ] Watch together functionality
- [ ] Music integration

### Phase 3
- [ ] Advanced recommendation engine
- [ ] Social sharing features
- [ ] Community insights sharing
- [ ] Gamification enhancements
- [ ] Mobile app

## 🔒 Security & Privacy

Priority areas:
- End-to-end encryption for user data
- Secure JWT token management
- MongoDB encryption at rest
- HTTPS enforcement
- Regular security audits
- GDPR & privacy compliance
- Data anonymization for shared insights
- Audit logging for all sensitive operations

## 📞 API Overview

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh token

### Workspace
- `GET /api/workspace/dashboard` - User dashboard
- `POST /api/workspace/milestones` - Create milestone
- `GET /api/workspace/milestones` - Get user milestones
- `POST /api/workspace/teams` - Create team

### Personal Space
- `GET /api/personal/profile` - User profile
- `POST /api/personal/friends` - Add friend
- `GET /api/personal/friends` - Get friend circle

### AI Engine
- `GET /api/ai/daily-summary` - Daily AI summary
- `POST /api/ai/feedback` - Submit AI feedback
- `GET /api/ai/insights` - Get shareable insights

## 📝 Environment Variables

Create a `.env` file in the backend directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/aio-square

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

# AI Engine
AI_API_KEY=your_api_key
AI_MODEL=gpt-4

# Security
ENCRYPTION_KEY=your_32_char_key
ENCRYPTION_ALGORITHM=aes-256-cbc

# CORS
CORS_ORIGIN=http://localhost:3000
```

## 🤝 Contributing

(Contributing guidelines to be added)

## 📄 License

MIT License - See LICENSE file for details

## 👨‍💻 Author

AIO² Development Team

---

**Last Updated**: December 10, 2025
**Version**: 1.0.0 (Initial Setup)
