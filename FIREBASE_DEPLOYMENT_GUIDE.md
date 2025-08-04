# Firebase Deployment Guide for TalentrixHRIS

## ⚠️ Important: Firebase Plan Requirements

**Option 1: Frontend Only (FREE - Spark Plan)**
- Deploy only the React frontend to Firebase Hosting
- Backend API needs to be deployed elsewhere (Vercel, Railway, etc.)

**Option 2: Full Stack (PAID - Blaze Plan Required)**
- Deploy both frontend and backend to Firebase
- Requires upgrading to Blaze plan: https://console.firebase.google.com/project/talentrix-36a82/usage/details

## Prerequisites

1. **Firebase CLI**: Already installed ✅
2. **Firebase Project**: Already configured (talentrix-36a82) ✅

## ✅ DEPLOYMENT SUCCESSFUL!

**Your TalentrixHRIS frontend is now live at:**
🌐 **https://talentrix-36a82.web.app**

**Project Console:** https://console.firebase.google.com/project/talentrix-36a82/overview

---

## Option 1: Frontend Only Deployment (FREE) ✅ COMPLETED

**What was deployed:**
- ✅ React frontend application
- ✅ All static assets (CSS, JS, images)
- ✅ Single Page Application routing configured

**What you need for full functionality:**
- 🔄 Backend API deployment (see Option 2 below)
- 🔄 Database connection
- 🔄 Environment variables setup

---

## Option 2: Full Stack Deployment (Requires Blaze Plan)

To deploy the complete application with backend API:

### 1. Upgrade Firebase Plan
Visit: https://console.firebase.google.com/project/talentrix-36a82/usage/details
- Upgrade to Blaze (pay-as-you-go) plan
- Firebase Functions are free for the first 2M invocations/month

### 2. Deploy Full Stack
```bash
# Restore full Firebase configuration
cp firebase-full-stack.json firebase.json

# Deploy everything
npm run firebase:deploy
```

### 3. Alternative Backend Deployment Options

If you prefer not to upgrade Firebase, you can deploy the backend elsewhere:

**Option A: Vercel**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy backend
cd server
vercel
```

**Option B: Railway**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Deploy backend
railway login
railway init
railway up
```

**Option C: Render**
- Connect your GitHub repo to Render
- Deploy as a Node.js service

## Project Structure

```
TalentrixHRIS/
├── client/                 # React frontend
├── functions/              # Firebase Functions (Express backend)
│   ├── src/
│   │   ├── index.ts       # Main function entry
│   │   ├── routes.ts      # API routes
│   │   ├── storage.ts     # Database operations
│   │   ├── services/      # Auth, OpenAI services
│   │   └── shared/        # Shared schemas
│   └── package.json
├── firebase.json          # Firebase configuration
├── .firebaserc           # Firebase project settings
└── package.json          # Main project
```

## Available Scripts

- `npm run dev` - Local development
- `npm run build:firebase` - Build frontend for Firebase
- `npm run firebase:deploy` - Build and deploy to Firebase
- `npm run firebase:serve` - Test locally with Firebase emulators

## Notes

- The frontend is served from Firebase Hosting
- The backend API runs on Firebase Functions
- All `/api/*` requests are routed to the Functions
- Static files are served from Firebase Hosting
- Database should be accessible from Firebase Functions (ensure firewall rules allow Firebase IPs)
