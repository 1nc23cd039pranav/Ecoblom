# 🚀 Echoloop Setup Guide

Complete step-by-step guide to set up and run the Echoloop Community Resource Tracking System.

## Phase 1: Local Development Setup

### Step 1: Project Installation

```bash
# Navigate to project directory
cd c:\Users\kanav\OneDrive\Desktop\Echoloop

# Install dependencies (already done)
npm install

# Verify installation
npm run lint
```

### Step 2: Firebase Project Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Click "Create a project" or use existing project
   - Enable Google Analytics (optional)
   - Wait for project creation

2. **Register Web App**
   - In Firebase console, click "Project Settings"
   - Under "Your apps", click web icon (</> )
   - Register app with name "Echoloop"
   - Copy the config object
   - Continue (don't need to copy - we'll get it differently)

3. **Get Firebase Config**
   - In Project Settings, go to "Your apps" section
   - Copy the entire config object
   - Paste into `.env.local`:

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=echoloop-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=echoloop-xxx
VITE_FIREBASE_STORAGE_BUCKET=echoloop-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### Step 3: Enable Firebase Services

#### A. Enable Firestore Database
1. In Firebase console, go to **Build** → **Firestore Database**
2. Click **Create Database**
3. Select region (closest to you or default)
4. Choose **Start in test mode** (for development)
   - ⚠️ Change to production mode before launching
5. Wait for database creation

#### B. Enable Phone Authentication
1. Go to **Build** → **Authentication**
2. Click **Get started**
3. In **Sign-in method**, click **Phone**
4. Enable it and click **Save**
5. Optional: Add test phone numbers in **Settings** → **Test numbers**

#### C. Enable reCAPTCHA (Optional but Recommended)
1. Go to **Build** → **reCAPTCHA Management**
2. Enable reCAPTCHA v3 for your app
3. This protects against automated attacks

### Step 4: Create Firestore Collections

In Firestore console, create these collections:

#### Collection: `users`
Add sample document:
```json
{
  "id": "user123",
  "name": "John Doe",
  "phone": "+919876543210",
  "role": "resident",
  "houseNumber": "A-101",
  "blockId": "block-a",
  "credits": 0,
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

#### Collection: `blocks`
Add sample documents:
```json
{
  "id": "block-a",
  "name": "Block A",
  "houses": [],
  "avgCredits": 0,
  "stats": {}
}
```

#### Collection: `houses`
Add sample documents:
```json
{
  "id": "house-101",
  "blockId": "block-a",
  "residents": ["user123"],
  "totalCredits": 0,
  "lastReport": null
}
```

#### Collection: `reports`
Empty for now (created by app)

#### Collection: `tasks`
Add sample documents:
```json
{
  "id": "task-1",
  "title": "Waste Collection",
  "category": "waste",
  "points": 10,
  "frequency": "weekly"
}
```

### Step 5: Deploy Firestore Security Rules

1. Update `firestore.rules` with your rules
2. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

3. Login to Firebase:
```bash
firebase login
```

4. Initialize Firebase in project:
```bash
firebase init
```
   - Select Firestore
   - Select your project
   - Use defaults for most prompts

5. Deploy rules:
```bash
firebase deploy --only firestore:rules
```

## Phase 2: Local Testing

### Step 1: Start Development Server

```bash
npm run dev
```

Server will start at `http://localhost:5173`

### Step 2: Test Authentication Flow

1. **Navigate to login page**
   - Should see phone input
   - Try entering 10-digit number

2. **Test Phone Auth (Development)**
   - Add test phone number in Firebase console:
     - Authentication → Settings → Test numbers
     - Add: +919876543210 with OTP: 123456
   - Enter phone number in app
   - Click "Send OTP"
   - Enter OTP: 123456
   - Should redirect to role selection

3. **Complete Setup**
   - Select "Resident" role
   - Enter name: "Test User"
   - Enter house: "A-101"
   - Select block: "Block A"
   - Click "Complete Setup"
   - Should redirect to dashboard

### Step 3: Test Features

#### Test Offline Mode
1. Open DevTools (F12) → Network
2. Set to "Offline"
3. Try creating a report
4. Report should save locally
5. Set back to "Online"
6. Should auto-sync

#### Test Report Entry
1. Go to "Report" page
2. Fill in form:
   - Type: Waste Collection
   - Amount: 5 kg
   - Description: Morning cleanup
3. Submit
4. Should see success message
5. Check Firestore console for new report

#### Test Navigation
1. Navigate between pages
2. Check that only correct pages show for role
3. Test back button
4. Test logout

### Step 4: Test Responsive Design

1. Open DevTools (F12)
2. Click device toggle (mobile/tablet/desktop)
3. Test at different sizes:
   - 320px (mobile)
   - 768px (tablet)
   - 1024px+ (desktop)
4. Verify touch targets are at least 48px

## Phase 3: Production Deployment

### Step 1: Build for Production

```bash
npm run build
```

This creates `dist/` folder with optimized build.

### Step 2: Configure Firebase for Production

1. **Update Firestore Security Rules**
   - Change from test mode to production rules
   - Implement proper role-based access control

2. **Set Firebase in Production Mode**
   - In Firebase console, go to Project Settings
   - Enable Production mode for Firestore

3. **Enable Multi-Region Firestore** (Optional)
   - Better performance globally
   - Additional costs

### Step 3: Deploy to Firebase Hosting

```bash
# Install Firebase CLI (if not done)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize (if not done)
firebase init hosting

# Deploy
firebase deploy
```

App will be live at `https://your-project.web.app`

### Step 4: Post-Deployment Checklist

- [ ] Test all authentication flows
- [ ] Verify offline functionality works
- [ ] Check all routes and pages load
- [ ] Test on mobile devices
- [ ] Verify Analytics (if enabled)
- [ ] Monitor error logs
- [ ] Test email notifications (if configured)
- [ ] Backup initial data
- [ ] Create admin user account
- [ ] Test role-based access

## Common Issues & Solutions

### Issue: Firebase Configuration Not Working

**Solution:**
```bash
# Check .env.local exists
ls -la .env.local

# Verify all keys are set
cat .env.local

# Restart dev server
npm run dev
```

### Issue: Phone Auth Not Working

**Solution:**
1. Verify phone auth enabled in Firebase
2. Add test phone number in Firebase console
3. Use correct test OTP (default: 123456)
4. Check browser console for specific error
5. Verify reCAPTCHA config if enabled

### Issue: Reports Not Syncing

**Solution:**
```bash
# Check IndexedDB in DevTools
# Application → IndexedDB → echoloopDB

# Check browser console for errors
# Verify online status

# Manual sync test:
# Offline sync test in console
```

### Issue: Build Size Too Large

**Solution:**
```bash
# Analyze bundle
npm run build -- --analyze

# Install analyzer
npm install --save-dev rollup-plugin-visualizer

# Add to vite.config.js:
# import { visualizer } from 'rollup-plugin-visualizer'
# plugins: [visualizer()]
```

## Environment-Specific Configuration

### Development (.env.local)
```env
VITE_FIREBASE_PROJECT_ID=echoloop-dev
VITE_OFFLINE_ENABLED=true
```

### Production (.env.production)
```env
VITE_FIREBASE_PROJECT_ID=echoloop-prod
VITE_OFFLINE_ENABLED=true
```

## Performance Optimization

1. **Enable Compression**
   - Firebase hosting auto-compresses

2. **Optimize Images**
   - Use WebP format
   - Compress before upload

3. **Code Splitting**
   - Vite automatically splits code
   - Lazy load route components

4. **Caching**
   - Set cache headers in firebase.json
   - Browser caches 30 days

5. **Monitor Performance**
   - Use Firebase Performance Monitoring
   - Check DevTools Lighthouse

## Monitoring & Maintenance

### Daily Tasks
- Monitor error logs
- Check user feedback
- Verify sync functionality

### Weekly Tasks
- Review analytics
- Check database size
- Backup critical data

### Monthly Tasks
- Update dependencies
- Review security rules
- Performance audit
- User growth review

## Useful Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Check for errors
npm run lint:fix         # Fix auto-fixable errors
npm run format           # Format code with Prettier

# Firebase
firebase login           # Login to Firebase
firebase init            # Initialize Firebase
firebase deploy          # Deploy to Firebase
firebase emulators:start # Start local emulator

# Debugging
npm run dev -- --inspect # Debug with Node inspector
```

## Next Steps

1. ✅ Setup complete
2. Start dev server with `npm run dev`
3. Test with your Firebase project
4. Deploy to Firebase Hosting
5. Monitor and maintain

## Support & Resources

- [Firebase Docs](https://firebase.google.com/docs)
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Happy coding! 🚀**
