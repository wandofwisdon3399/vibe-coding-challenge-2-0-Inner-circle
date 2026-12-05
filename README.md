# SportSync Academy Manager

A comprehensive sports academy management system built with React 19 and Express.js.

## Features

- **Player Management**: Register players with auto-generated IDs, profile management, and achievements tracking
- **Match Scheduling**: Create and manage fixtures across multiple sports with participant lists
- **Attendance Tracking**: Daily sessions with check-in/check-out, late/absent tracking
- **Scout Portal**: View players who meet readiness criteria (75% attendance + 2+ completed matches)
- **Coach Workspace**: Manage assigned players, update positions, view team performance
- **Player Self-Service**: Players can view their profile, attendance, and match history

## Sports

Football, Cricket, Basketball, Badminton, Tennis, Volleyball, and Other.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite 8 |
| Backend | Express 5, Mongoose |
| Database | MongoDB Atlas |
| Auth | JWT, HTTP-only cookies |
| Hosting | Vercel (frontend), Render (backend) |

## Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- MongoDB (local or Atlas)

### Setup
1. Clone the repository
2. Copy `.env.example` to `.env` and fill in values:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start both servers:
   ```bash
   # Terminal 1: Backend
   npm run server

   # Terminal 2: Frontend
   npm run dev
   ```
5. Visit `http://localhost:5173`

### Create First Admin
```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:5173/api/auth/setup-admin -ContentType "application/json" -Body '{"username":"admin","password":"YOUR-PASSWORD","setupKey":"YOUR-ADMIN_SETUP_KEY"}'
```

## API Endpoints

All endpoints are prefixed with `/api/`. See [COMPILATION.md](./COMPILATION.md) for complete API documentation.

### Authentication
- `POST /api/auth/setup-admin` - Create initial admin account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Main Resources
- `GET|POST|PATCH|DELETE /api/players` - Player CRUD
- `GET|POST|PATCH /api/matches` - Match CRUD
- `GET /api/attendance` - Attendance data
- `GET|POST /api/readiness` - Scout readiness scores

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Environment Variables
| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT signing secret (48+ chars) |
| `ADMIN_SETUP_KEY` | Initial admin creation key |
| `CLIENT_ORIGIN` | Production frontend URL |
| `NODE_ENV` | `development` or `production` |

## Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start backend server (production)
npm run server   # Start backend with hot-reload
npm run lint     # Run ESLint
```

## Project Structure

```
sports-academy-ui/
├── public/              # Static assets
├── server/              # Express backend
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   └── utils/           # Helper functions
├── src/                 # React frontend
│   ├── App.jsx          # Admin dashboard
│   ├── CoachWorkspace.jsx
│   ├── PlayerWorkspace.jsx
│   ├── ScoutWorkspace.jsx
│   └── ...
├── docs/                # Documentation
└── package.json
```

## Documentation

- [COMPILATION.md](./COMPILATION.md) - Project knowledge compilation
- [SPECIFICATIONS.md](./SPECIFICATIONS.md) - Technical specifications
- [TEST_PLAN.md](./TEST_PLAN.md) - Testing strategy
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide

## License

Built for SportSync Academy Management.