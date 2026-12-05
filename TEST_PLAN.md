# Test Plan

## Unit Tests

### Backend Tests

#### Auth Routes
- [ ] POST /setup-admin - Valid setup key creates admin
- [ ] POST /setup-admin - Invalid setup key rejected
- [ ] POST /setup-admin - Duplicate admin rejected
- [ ] POST /login - Valid credentials return user
- [ ] POST /login - Invalid credentials rejected
- [ ] POST /login - Case-insensitive username
- [ ] GET /me - Returns current user
- [ ] POST /change-password - Valid changes
- [ ] POST /change-password - Invalid current password
- [ ] POST /change-password - Weak new password

#### Player Routes
- [ ] GET /players - Admin gets all
- [ ] GET /players - Coach gets assigned sports only
- [ ] GET /players - Player gets own record
- [ ] POST /players - Creates player and account
- [ ] POST /players - Missing required fields
- [ ] PATCH /players/:id - Updates player
- [ ] DELETE /players/:id - Soft deactivates
- [ ] GET /players/:id/account - Returns account status
- [ ] POST /players/:id/account - Creates login

#### Match Routes
- [ ] GET /matches - Role-based filtering
- [ ] POST /matches - Validates participants
- [ ] PATCH /matches/:id - Updates match
- [ ] POST /matches/:id/result - Records result

#### Attendance Routes
- [ ] GET /sessions/today - Returns today's session
- [ ] POST /sessions/start - Creates new session
- [ ] POST /sessions/:id/checkin - Records check-in
- [ ] PATCH /sessions/:id/records/:playerId - Updates status
- [ ] POST /sessions/:id/close - Closes with auto-absent
- [ ] POST /sessions/:id/reopen - Reopens with reason
- [ ] GET /summary - Returns dashboard data

#### Readiness Routes
- [ ] GET /readiness - Returns Ready players
- [ ] GET /readiness/:id - Returns detailed evaluation

### Frontend Tests

#### Component Tests
- [ ] LoginPage - Form validation
- [ ] App.jsx - Role-based rendering
- [ ] CoachWorkspace - Sport filtering
- [ ] PlayerWorkspace - Own data display
- [ ] MatchesPage - Match creation
- [ ] AttendancePage - Check-in functionality

#### Integration Tests
- [ ] Full login flow
- [ ] Player registration flow
- [ ] Match scheduling flow
- [ ] Attendance recording flow

## API Tests

### Authentication
Test file: `tests/api/auth.test.js`

| Test | Request | Expected |
|------|---------|----------|
| Setup admin | POST /api/auth/setup-admin | 201, user created |
| Login valid | POST /api/auth/login | 200, cookie set |
| Login invalid | POST /api/auth/login | 401 |
| Get me | GET /api/auth/me | 200, user info |
| Change password | POST /api/auth/change-password | 200 |

### Players
Test file: `tests/api/players.test.js`

| Test | Request | Expected |
|------|---------|----------|
| List players (admin) | GET /api/players | 200, all players |
| List players (coach) | GET /api/players | 200, assigned only |
| Get single player | GET /api/players/:id | 200, player data |
| Create player | POST /api/players | 201, player + credentials |
| Update player | PATCH /api/players/:id | 200, updated player |
| Deactivate player | DELETE /api/players/:id | 200, player inactive |

## E2E Tests

### Cypress Test Scenarios
1. **Admin Flow**
   - Login as admin
   - Create coach
   - Create player
   - Schedule match
   - Record attendance
   - View dashboard

2. **Coach Flow**
   - Login as coach
   - View assigned players
   - Update player position
   - Check availability

3. **Scout Flow**
   - Login as scout
   - View Ready players
   - View player details

4. **Player Flow**
   - Login as player
   - View profile
   - View attendance history

## Manual Testing Checklist

### Before Each Release
- [ ] Test login on all roles
- [ ] Verify password change required
- [ ] Test player creation and account sharing
- [ ] Test match scheduling and result recording
- [ ] Test attendance check-in/check-out
- [ ] Test session close and reopen
- [ ] Verify scout eligibility calculations
- [ ] Test on mobile viewport
- [ ] Test photo upload (size limits)
- [ ] Verify data persistence

### Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

## Test Data

### Test Users
| Username | Password | Role |
|----------|----------|------|
| admin@test.com | Test@123456 | admin |
| coach@test.com | Test@123456 | coach (sports: Football) |
| scout@test.com | Test@123456 | scout |
| player@test.com | Test@123456 | player |

### Test Fixtures
- 10 sample players with various sports
- 5 past matches with results
- 3 upcoming matches
- Attendance records for last 30 days

## Coverage Targets
- Backend: 85% statement coverage
- Frontend: 70% statement coverage