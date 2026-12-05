# Technical Specifications

## Data Models

### Player Model Schema
```typescript
{
  playerId: string,    // Auto-generated: "SA-0001", unique, sparse
  firstName: string,   // Required, 80 chars max
  lastName: string,    // Required, 80 chars max
  age: number,         // Required, 5-100 range
  sport: string,       // Primary sport (legacy)
  sports: string[],    // Array of all sports
  phone: string,       // Optional, 30 chars max
  email: string,       // Optional, 160 chars max, lowercase
  position: string,    // Optional, 80 chars max
  status: "Active" | "Inactive",
  statusReason: string,
  photo: string,       // Base64 encoded
  notes: noteSchema[],
  achievements: achievementSchema[],
  user: ObjectId,      // Reference to User
  createdAt: Date,
  updatedAt: Date
}
```

### Match Model Schema
```typescript
{
  title: string,       // Required, 120 chars max
  sport: string,       // Required, 80 chars max
  date: Date,          // Required
  venue: string,       // Optional, 160 chars max
  opponent: string,    // Optional, 120 chars max
  status: "Upcoming" | "Completed" | "Cancelled",
  result: string,      // Score/result
  participants: [{
    player: ObjectId,
    performance: "Excellent" | "Good" | "Average" | "Needs Improvement" | ""
  }][],
  resultRecordedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance Model Schema
```typescript
{
  session: ObjectId,        // Required, ref: AttendanceSession
  player: ObjectId,           // Required, ref: Player, indexed
  date: string,              // Required, "YYYY-MM-DD"
  status: "Present" | "Absent" | "Late" | "Excused",
  sports: string[],          // Snapshot at time of recording
  note: string,              // Optional, 300 chars max
  markedAt: Date,
  auto: boolean,             // Auto-created when session closed
  createdAt: Date,
  updatedAt: Date
}
```

## API Design Patterns

### Response Format
All endpoints return JSON:
```json
{
  "message": "Success message",
  "data": {...}  // Optional
}
```

### Error Handling
- 400: Bad request (validation errors)
- 401: Unauthorized (missing/invalid auth)
- 403: Forbidden (permission denied)
- 404: Not found
- 409: Conflict (duplicate resources)
- 500: Server error

### Authentication
- HTTP-only cookie: `sportsync_token`
- JWT with 1-day expiration
- SameSite: Lax
- Credentials: Included in requests

## Frontend State Structure

### App.jsx State Variables
```javascript
// Authentication
currentUser, newPlayerCredentials, authChecking

// Main data
players[], matches[], matchesLoading, matchesError
attSummary, attError

// Player management
loading, loadError, showForm, editingPlayer, selectedPlayer
form, formError, saving, filter, search

// Player profile
noteText, achievement, detailError

// Navigation
activePage, selectedSport, matchIntent
```

## Environment Configuration

### Development
```
MONGODB_URI=mongodb+srv://localhost:27017/sportsync-dev
JWT_SECRET=dev-secret-key
ADMIN_SETUP_KEY=dev-setup-key
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

### Production
```
MONGODB_URI=mongodb+srv://cluster.mongodb.net/sportsync?retryWrites=true&w=majority
JWT_SECRET=<48+ char random hex>
ADMIN_SETUP_KEY=<48+ char random hex>
NODE_ENV=production
CLIENT_ORIGIN=https://your-project.vercel.app
```