# SportSync Academy Manager

A full-stack sports academy management platform built with **Next.js 16 (App Router)**, **React 19**, **Express 5**, and **MongoDB (Mongoose)**.

SportSync unifies academy operations under four role-based workspaces led by the **Head Coach (Admin)**, alongside **Coaches**, **Scouts**, and **Players**.

---

## Roles & Capabilities

### Head Coach (Admin)
The **Head Coach (`admin` role)** oversees the entire academy:
- **Player Management**: Register players with auto-generated IDs (`SA-XXXX`), manage multi-sport profiles, track achievements and private notes, activate/deactivate rosters, and provision player login accounts.
- **Coach & Scout Management**: Create and manage Coach (with assigned sports) and Scout accounts with one-time temporary passwords and mandatory first-login password rotation.
- **Attendance Control**: Start, close (auto-marking unmarked active players as `Absent`), and reopen daily academy-wide sessions (with mandatory audit reason), plus view monthly CSV reports.
- **Match & 1–10 Performance Scoring**: Schedule fixtures across all sports, record results, and rate each participating player from **1 to 10**. Players marked `Absent` on a match date are automatically refused on match selection/results and displayed as **Absent**.
- **Trial Readiness & Trial Squads**: Compare players across all sports by readiness criteria, attendance %, and 1–10 match score; select, edit, and permanently lock 5-player trial squads.

### Coach (`coach` role)
- Scoped strictly to their `assignedSports`.
- View active players in their sports and update playing positions.
- Mark daily attendance and open or close/lock daily sessions (reopening a closed session remains Head Coach / Admin only).
- Schedule matches and record 1–10 scores for their assigned sports.
- View Trial Readiness and build/lock Trial Squads for their assigned sports.

### Scout (`scout` role)
- Read-only access to **Ready** players who meet the academy's Trial Readiness criteria.
- View Trial Squads (read-only) by sport and date.

### Player (`player` role)
- Self-service portal showing profile, achievements, attendance history & monthly breakdown, match history with 1–10 scores (or `Absent` if absent on match day), and today's Trial Squad selection status.

---

## Key Business Rules

- **Trial Readiness**: An Active player is **Ready** when both are met:
  1. **Attendance ≥ 75%** (`(Present + Late) / (Present + Late + Absent)` across closed sessions; `Excused` is ignored).
  2. **Completed Matches ≥ 2**.
  - Players are compared and ranked by: **Ready status → criteria met → average 1–10 match score → attendance %**.
- **Trial Squads (Max 5 per sport/date)**:
  - **> 5 Ready players**: Displays a **Suggested Top 5 Players** list ranked by match score and pre-selects them; Head Coach / Coach can edit or lock.
  - **5 Ready players**: Auto-selects all 5 and prompts to lock the squad.
  - **< 5 Ready players (e.g., 4)**: Auto-selects available players and flags the squad as **short**.
  - **Same-day exclusivity**: A player selected in any squad (locked or unlocked) on a given date cannot be chosen for another sport's squad on the same date.
  - **Locking**: Once locked, no further edits are permitted.
- **Closed Sessions & Match-Day Absence**:
  - Closing an attendance session locks check-ins/edits unless explicitly reopened by the **Head Coach (Admin)**.
  - Any player marked `Absent` on a match's date is refused from match participation/results and displays as `Absent`.

---

## Supported Sports

`Football`, `Cricket`, `Basketball`, `Badminton`, `Tennis`, `Volleyball`, and `Other`.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16 (App Router), React 19 |
| Backend | Express 5, Mongoose 9 |
| Database | MongoDB Atlas |
| Auth | JWT in HTTP-only `sportsync_token` cookie (`SameSite: Lax`) |
| Hosting | Vercel (frontend), Render (backend) |

---

## Local Development

### Prerequisites
- Node.js 20+
- MongoDB Atlas (or local MongoDB)

### Setup
1. Clone the repository and copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Fill in `.env` (`MONGODB_URI`, `JWT_SECRET`, `ADMIN_SETUP_KEY`, `PORT=5000`).
3. Install dependencies:
   ```powershell
   npm install
   ```
4. *(Optional)* Seed sample data (43 players across all 7 sports, 3 coaches, 2 scouts, 12 closed sessions, 20 matches, and 2 trial squads):
   ```powershell
   node server/seed.js
   ```
   To remove seeded sample data later without touching real records:
   ```powershell
   node server/seed.js --remove
   ```
5. Start both servers in separate terminals:
   ```powershell
   # Terminal 1: Express API (http://localhost:5000)
   npm run server

   # Terminal 2: Next.js Frontend (http://localhost:3000)
   npm run dev
   ```

### Create the Initial Head Coach (Admin) Account
```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/auth/setup-admin -ContentType "application/json" -Body '{"username":"headcoach","password":"YOUR-STRONG-PASSWORD","setupKey":"YOUR-ADMIN_SETUP_KEY"}'
```

### Demo Accounts (Seeded)
The Sign In page includes one-click **Demo Account** buttons for testing (password: `SamplePass123!`):
- **Coach**: `coach.rahul@sample.test` (Football, Basketball)
- **Scout**: `scout.meera@sample.test`
- **Player**: `sa-0107` (Aarav Sharma — Ready)

---

## API Endpoints (`/api/*`)

- **Auth**: `POST /api/auth/setup-admin`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `POST /api/auth/change-password`
- **Players**: `GET|POST /api/players`, `GET|PATCH|DELETE /api/players/:id`, `GET|POST /api/players/:id/account`
- **Coaches** *(Head Coach only)*: `GET|POST /api/coaches`, `GET|PATCH /api/coaches/:id`, `PATCH /api/coaches/:id/status`
- **Scouts** *(Head Coach only)*: `GET|POST /api/scouts`, `GET|PATCH /api/scouts/:id`, `PATCH /api/scouts/:id/status`
- **Attendance**: `GET /api/attendance/sessions/today`, `GET /api/attendance/sessions`, `POST /api/attendance/sessions/start`, `GET /api/attendance/sessions/:id`, `POST /api/attendance/sessions/:id/checkin`, `PATCH|DELETE /api/attendance/sessions/:id/records/:playerId`, `POST /api/attendance/sessions/:id/close`, `POST /api/attendance/sessions/:id/reopen`, `GET /api/attendance/search`, `GET /api/attendance/summary`, `GET /api/attendance/monthly`, `GET /api/attendance/player/:id`
- **Matches**: `GET|POST /api/matches`, `GET|PATCH /api/matches/:id`, `POST /api/matches/:id/result`
- **Trial Readiness**: `GET /api/readiness`, `GET /api/readiness/:id`
- **Trial Squads**: `GET|POST /api/squads`, `GET /api/squads/eligible`, `GET /api/squads/my`, `GET /api/squads/:sport/:date`, `PATCH /api/squads/:id`, `POST /api/squads/:id/lock`
- **Health**: `GET /api/health`

---

## Scripts

```powershell
npm run dev       # Start Next.js dev server (port 3000)
npm run build     # Build Next.js for production
npm run next:start# Start Next.js production server
npm run server    # Start Express backend with watch mode (port 5000)
npm run start     # Start Express backend (used by Render)
npm run lint      # Run ESLint
```
