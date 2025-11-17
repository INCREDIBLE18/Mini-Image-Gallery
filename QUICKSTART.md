# Quick Start Guide

## Running the Application

### Option 1: Two Separate Terminals

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Option 2: PowerShell Commands

**Backend:**
```powershell
cd d:\Mini_Image_Gallery\backend; npm start
```

**Frontend (in another terminal):**
```powershell
cd d:\Mini_Image_Gallery\frontend; npm start
```

## Testing

**Run backend tests:**
```bash
cd backend
npm test
```

## Verify Setup

1. Backend should be running on: http://localhost:5000
2. Frontend should be running on: http://localhost:3000
3. Browser should automatically open to http://localhost:3000

## Quick Test

1. Click "Upload Image" button
2. Select a JPEG or PNG image (under 3MB)
3. Watch the progress bar
4. See your image appear in the gallery
5. Click "Delete" to remove it

## Troubleshooting

**Port already in use:**
- Kill the process using the port or change PORT in backend/server.js

**CORS errors:**
- Make sure backend is running before frontend
- Check that API_URL in frontend/src/App.js matches backend port

**Module not found:**
- Run `npm install` in both backend and frontend directories
