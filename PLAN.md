# Implementation Plan: Squad Selection Feature

## ✅ COMPLETED TASKS

### Backend - Done

1. **`server/models/Squad.js`** ✅ Created
   - Schema with date, sport, locked, members
   - Index on `{ date: 1, sport: 1 }`
   - Pre-save validation for max 5 members
   - Helper method `canAddPlayer()` for conflict checking

2. **`server/routes/squads.js`** ✅ Created
   - `GET /api/squads` - List all squads (filterable by coach)
   - `GET /api/squads/:sport/:date` - Get squad for date/sport
   - `GET /api/squads/eligible` - Get eligible players for date
   - `POST /api/squads` - Create new squad
   - `PATCH /api/squads/:id` - Add/remove players
   - `POST /api/squads/:id/lock` - Lock a squad

3. **`server/routes/scouts.js`** ✅ Updated
   - Admin-only routes preserved for scout account management
   - Note: Scout views squad via /api/squads endpoint

4. **`server/server.js`** ✅ Updated
   - Added squadsRouter import and route registration
   - Added console log for new endpoint

5. **`server/utils/readiness.js`** ✅ Updated
   - Added `getPlayerSportAverage()` - calculates avg score per sport
   - Added `getEligiblePlayersForSquad()` - gets Ready players with averages

### Frontend - Remaining

The frontend components still need to be created:
- `src/TrialSquadPage.jsx` - Main squad selection page
- Updates to `App.jsx` - Route configuration
- Updates to `CoachWorkspace.jsx` - Squad navigation
- Updates to `ScoutWorkspace.jsx` - Squad display
- Updates to `PlayerWorkspace.jsx` - Personal squad status

---

## Database Design (Reference)

```javascript
// server/models/Squad.js

{
  date: String,           // "YYYY-MM-DD"
  sport: String,          // "Football", "Cricket", etc.
  locked: Boolean,        // Default false
  lockedAt: Date,         // When locked
  lockedBy: String,       // Who locked it (username)
  members: [{
    player: ObjectId,     // Reference to Player
    selectionDate: Date,  // When this member was selected
    note: String          // Optional note
  }],
  createdAt: Date,
  updatedAt: Date
}
```

**Constraints:**
- Max 5 members (validated in pre-save hook)
- Unique composite index prevents same player in multiple unlocked squads per date
- Squad date cannot be in the past

---

## Backend API Routes

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/squads | coach/admin | Create new squad for assigned sport |
| GET | /api/squads | coach/admin | List all squads |
| GET | /api/squads/:sport/:date | coach/admin | Get squad for date/sport |
| GET | /api/squads/eligible | coach/admin | Get eligible players for date |
| PATCH | /api/squads/:id | coach | Add/remove players |
| POST | /api/squads/:id/lock | coach | Lock the squad |

---

## Remaining Frontend Tasks

### Files to Create
1. `src/TrialSquadPage.jsx` - New React page

### Files to Modify
1. `src/App.jsx` - Add squad routes and role-based views
2. `src/CoachWorkspace.jsx` - Add squad tab/navigation
3. `src/ScoutWorkspace.jsx` - Add squad display section
4. `src/PlayerWorkspace.jsx` - Add personal squad status

---

## Key Validation Rules (Enforced in Backend)

When creating/editing a squad:
1. ✅ Coach must have assigned sport
2. ✅ Squad date cannot be in the past
3. ✅ Player must be Ready (75% attendance + 2+ matches)
4. ✅ Player must not already be in another squad same date
5. ✅ Player must not be absent on squad date
6. ✅ Cannot edit after lock
7. ✅ Maximum 5 members

---

## Scout & Player Views

### Scout View
- Sees all squads via `/api/squads` 
- Each player shows their average score in that sport
- "Short squad" indicator if <5 members

### Player View
- Sees own squad status via `GET /api/squads/me`
- Shows "Selected" or "Not selected"
- Shows their average score in their sports

---

## Testing Checklist

### Backend Routes to Test
- [ ] Create squad with valid players
- [ ] Reject squad for past date
- [ ] Reject player who is absent
- [ ] Reject player who is not Ready
- [ ] Reject duplicate players same date
- [ ] Reject more than 5 players
- [ ] Lock squad and verify no edits allowed
- [ ] Verify scout can view squads
- [ ] Verify player can see own status

### Frontend Pages to Test
- [ ] Coach selects squad, adds players, locks
- [ ] Scout views squad with averages
- [ ] Player views own status
- [ ] Verify short squad indicator
- [ ] Verify error messages for invalid actions

---

## Verification Checklist

After full implementation:
- [ ] Attendance sessions open/close still works
- [ ] Match creation refuses absent players
- [ ] Ready definition unchanged (attendance % + match count)
- [ ] Scout still only sees Ready players
- [ ] Players still see only their own data
- [ ] Squad creation requires coach role
- [ ] Squad is limited to assigned sports
- [ ] Squad lock is permanent
- [ ] Eligible players sorted by average score