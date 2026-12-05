# SportSync Academy UI - Project Knowledge Compilation

## Project Overview

**SportSync Academy** is a full-stack sports academy management system consisting of:
- **Frontend**: React 19 application built with Vite (client-side)
- **Backend**: Express.js API with MongoDB (server-side)
- **Deployment**: Vercel (frontend) + Render (backend) + MongoDB Atlas

## Project Structure

```
sports-academy-ui/
├── public/                # Static assets
├── server/                # Express backend
│   ├── middleware/
│   │   └── auth.js         # Authentication middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API route handlers
│   └── utils/              # Utility functions
├── src/                    # React frontend
│   ├── App.jsx             # Main admin application
│   ├── index.css           # Global styles
│   └── assets/             # Images
├── package.json
├── vite.config.js
├── vercel.json
└── DEPLOYMENT.md
```

## Technology Stack

### Frontend (React)
- **React 19.3.1** - Component library
- **Vite 8.3.5** - Build tool
- **React DOM 19.3.1** - Rendering
- **Router**: Hash-based routing via `useMobileNav.js`
- **State Management**: React hooks (useState, useEffect, useMemo, useCallback)

### Backend (Node.js)
- **Express 5.3.0** - Web framework
- **MongoDB** - Database (via Mongoose 9.11.4)
- **JWT** - Token-based authentication
- **bcryptjs** - Password hashing
- **cookie-parser** - Cookie handling
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

## User Roles & Permissions

| Role | Description |
|------|-------------|
| **admin** | Full access to all features, player registration, coach management, match scheduling, trial readiness |
| **coach** | View/edit assigned players, schedule matches, record attendance |
| **scout** | Read-only view of Scout-Ready players (75% attendance + 2+ completed matches) |
| **player** | View own profile, attendance history, and match participation |

## Backend API Routes

### Authentication (`/api/auth`)
- `POST /setup-admin` - Create initial admin account (requires `ADMIN_SETUP_KEY`)
- `POST /login` - User login (sets `sportsync_token` cookie)
- `POST /logout` - Clear session
- `GET /me` - Get current user info
- `POST /change-password` - Change password

### Players (`/api/players`)
- `GET /` - List players (filtered by role)
- `GET /:id` - Get single player
- `POST /` - Create player (admin only, auto-creates login account)
- `PATCH /:id` - Update player
- `DELETE /:id` - Deactivate player (soft-delete)
- `GET /:id/account` - Check login account status
- `POST /:id/account` - Create login for existing player

### Matches (`/api/matches`)
- `GET /` - List matches (filtered by role/sport)
- `GET /:id` - Get match details with participants
- `POST /` - Create match
- `PATCH /:id` - Update match
- `POST /:id/result` - Record result

### Attendance (`/api/attendance`)
- `GET /sessions/today` - Today's session
- `GET /sessions` - Recent sessions
- `POST /sessions/start` - Start session (admin)
- `GET /sessions/:id` - Get session with records
- `POST /sessions/:id/checkin` - Check-in player
- `PATCH /sessions/:id/records/:playerId` - Set attendance status
- `DELETE /sessions/:id/records/:playerId` - Remove check-in
- `POST /sessions/:id/close` - Close session (admin)
- `POST /sessions/:id/reopen` - Reopen session (admin)
- `GET /player/:id` - Player attendance history
- `GET /summary` - Dashboard summary
- `GET /monthly` - Monthly report

### Readiness (`/api/readiness`)
- `GET /` - List Ready players (75% attendance + 2+ completed matches)
- `GET /:id` - Detailed evaluation for one player

### Coaches (`/api/coaches`)
- `GET /` - List coaches (admin)
- `GET /:id` - Get single coach
- `POST /` - Create coach with login
- `PATCH /:id` - Update coach
- `PATCH /:id/status` - Activate/deactivate

### Scouts (`/api/scouts`)
- Scout-specific routes for read-only access

## Database Models

### User
- `username` - Login ID (email for staff, Player ID for players)
- `passwordHash` - Bcrypt hashed password
- `role` - admin/coach/scout/player
- `isActive` - Account status
- `assignedSports` - For coaches
- `player` - Reference to Player
- `mustChangePassword` - Force password change

### Player
- `playerId` - Auto-generated (SA-0001, SA-0002, ...)
- `firstName`, `lastName`, `age`, `position`
- `sport`, `sports` - Primary sport and all sports
- `phone`, `email`
- `status` - Active/Inactive
- `photo` - Base64 encoded
- `notes`, `achievements` - Player records

### Match
- `title`, `sport`, `date`, `venue`, `opponent`
- `status` - Upcoming/Completed/Cancelled
- `result` - Score/result
- `participants` - Players with performance ratings

### AttendanceSession
- `date` - "YYYY-MM-DD"
- `status` - Open/Closed
- `startedBy`, `closedBy`
- `reopenHistory` - Track reopenings

### Attendance
- `session`, `player`
- `status` - Present/Absent/Late/Excused
- `sports` - Snapshot of player's sports
- `note`, `markedAt`, `auto`

## Frontend Application Structure

### Main Admin App (`App.jsx`)
Role-based routing to different workspaces:
- **Admin**: Full dashboard with all pages (dashboard, players, coaches, scouts, games, attendance, matches, trials)
- **Coach**: `CoachWorkspace.jsx` - Assigned sports only
- **Scout**: `ScoutWorkspace.jsx` - Ready players view
- **Player**: `PlayerWorkspace.jsx` - Own profile and matches

### Key Components
- `LoginPage.jsx` - Authentication
- `ChangePasswordPage.jsx` - Mandatory password change
- `AttendancePage.jsx` - Attendance check-in
- `MatchesPage.jsx` - Fixture management
- `DashboardWidgets.jsx` - Stats and activity feed
- `PlayerAccountPanel.jsx` - Credential display
- `LoginCredentialsPanel.jsx` - New player credentials

### Sports Supported
Football, Cricket, Basketball, Badminton, Tennis, Volleyball, Other

## Authentication Flow

1. **Login**: POST to `/api/auth/login` → sets `sportsync_token` HTTP-only cookie
2. **Session Restore**: On app load, GET `/api/auth/me` to verify session
3. **Password Change**: If `mustChangePassword`, redirect to change password page
4. **Logout**: POST `/api/auth/logout` → clears cookie

## Player Registration Flow

1. Admin creates player via POST `/api/players`
2. System generates `playerId` (SA-0001, etc.)
3. Auto-creates login account with username = Player ID
4. Generates temporary password
5. Credentials returned to Admin to share with player
6. Player must change password on first login

## Scout Readiness Criteria

A player is "Scout-Ready" if they meet BOTH criteria:
- **Attendance**: 75%+ (Present + Late) of (Present + Late + Absent) sessions
- **Matches**: 2+ completed matches

## Environment Variables

```
MONGODB_URI     - MongoDB Atlas connection string
JWT_SECRET      - Secret for JWT signing
ADMIN_SETUP_KEY - Key to create initial admin account
CLIENT_ORIGIN   - Production frontend URL(s) for CORS
NODE_ENV        - development/production
PORT            - Server port (default 5000)
```

## API Proxy Configuration

- **Development**: Vite proxies `/api/*` to `http://localhost:5000`
- **Production**: Vercel rewrites `/api/*` to Render backend

## Deployment Process (Render + Vercel)

1. Set MongoDB Atlas IP whitelist to `0.0.0.0/0`
2. Create Render Web Service (Node, `npm start`)
3. Set environment variables in Render
4. Deploy frontend to Vercel
5. Update `vercel.json` with Render URL
6. Set `CLIENT_ORIGIN` in Render environment

## Build Scripts

```json
{
  "dev": "vite",           // Development server
  "build": "vite build",   // Production build
  "preview": "vite preview",
  "start": "node server/server.js",  // Start backend
  "server": "node --watch server/server.js",  // Hot-reload backend
  "lint": "eslint ."
}
```

## Git Status (at time of compilation)

- **Current branch**: main
- **Recent commits**:
  - d193203 Delete README.md content
  - d6ed82d Update SportSync application
  - 6a6dd19 Configure production API proxy
  - f389a04 Initial commit - SportSync Academy Manager

- **Status**: One modified file: `sports-academy-ui.zip` (tracked in git but likely should be ignored)