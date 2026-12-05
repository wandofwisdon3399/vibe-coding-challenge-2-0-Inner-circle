# Local Deployment Guide

## Prerequisites
- Node.js 20+ installed
- MongoDB running locally or Atlas account

## Quick Start (Local Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
```bash
# Copy the example file
copy .env.example .env

# Edit .env with your values:
# MONGODB_URI=mongodb://localhost:27017/sportsync
# JWT_SECRET=your-secret-key-here (at least 48 characters)
# ADMIN_SETUP_KEY=your-setup-key-here (at least 48 characters)
# NODE_ENV=development
# CLIENT_ORIGIN=http://localhost:5173
```

### 3. Start MongoDB (if using local)
```bash
# Windows - if MongoDB is installed
net start MongoDB

# Or use MongoDB Atlas (cloud)
# Set MONGODB_URI to your Atlas connection string
```

### 4. Create Initial Admin Account
Open a new terminal and run:
```powershell
# PowerShell
Invoke-RestMethod -Method Post -Uri http://localhost:5173/api/auth/setup-admin -ContentType "application/json" -Body '{"username":"admin","password":"YOUR-STRONG-PASSWORD","setupKey":"YOUR-ADMIN_SETUP_KEY"}'
```

Or use curl (if available):
```bash
curl -X POST http://localhost:5173/api/auth/setup-admin \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"YOUR-STRONG-PASSWORD","setupKey":"YOUR-ADMIN_SETUP_KEY"}'
```

### 5. Start Both Servers

In **Terminal 1** - Backend (Express):
```bash
npm run server
```

In **Terminal 2** - Frontend (Vite):
```bash
npm run dev
```

### 6. Access the Application
Open your browser to: http://localhost:5173

## Troubleshooting

### Port Already in Use
If you get "Port already in use" error:
- Change PORT in `.env` file
- Or stop any existing Node.js processes using that port

### MongoDB Connection Failed
- Ensure MongoDB is running or check your Atlas connection string
- Check firewall/network settings if using Atlas

### API Not Responding
- Check both terminals for error messages
- Ensure backend is running on port 5000
- Check CORS configuration in `.env`

### Login Issues
- Verify ADMIN_SETUP_KEY matches what you sent in the setup request
- Check that admin account was created successfully

## Squad Selection Feature

After logging in as admin:
1. Go to **Coaches** to create a coach
2. Go to **Players** to create players with sports
3. Go to **Matches** to schedule and complete matches
4. Go to **Attendance** to check players in/out and close sessions
5. Go to **Trial Squad** to select and lock squads

## Production Build

To build for production:
```bash
npm run build
```

The built files will be in the `dist/` directory.