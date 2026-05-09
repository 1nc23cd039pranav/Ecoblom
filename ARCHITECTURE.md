# 📋 Echoloop Project Architecture & Structure

Complete documentation of the Echoloop Community Resource Tracking System architecture, components, and data flow.

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     React 18 + Vite Frontend                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │         React Components & Pages                       │   │
│  │  (Authentication, Dashboard, Reports, Community)       │   │
│  └────────────────────────────────────────────────────────┘   │
│                            ↓↑                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  Context API (Auth, Offline)                           │   │
│  └────────────────────────────────────────────────────────┘   │
│                            ↓↑                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  Firebase Services & Offline Storage Layer             │   │
│  │  ├─ Firebase (Authentication, Firestore)              │   │
│  │  ├─ Dexie (IndexedDB)                                 │   │
│  │  └─ LocalStorage/SessionStorage                        │   │
│  └────────────────────────────────────────────────────────┘   │
│                            ↓↑                                  │
└─────────────────────────────────────────────────────────────────┘
                            ↓↑
┌─────────────────────────────────────────────────────────────────┐
│            Firebase Backend (Cloud Services)                    │
├─────────────────────────────────────────────────────────────────┤
│  ├─ Authentication (Phone-based OTP)                           │
│  ├─ Firestore Database                                        │
│  │  ├─ users                                               │
│  │  ├─ blocks                                              │
│  │  ├─ houses                                              │
│  │  ├─ reports                                             │
│  │  └─ tasks                                               │
│  ├─ Security Rules (Role-based access)                       │
│  └─ Hosting (Static site deployment)                        │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow Diagram

```
User Action (Online)
    ↓
Components & Pages
    ↓
Context State
    ↓
Firebase Services
    ↓
Firestore Database
    ↓
Real-time sync to cache


User Action (Offline)
    ↓
Components & Pages
    ↓
Context State
    ↓
Offline Storage Services
    ↓
Dexie (IndexedDB) + LocalStorage
    ↓
Sync Queue Created
    ↓
[Connection Restored]
    ↓
Auto-sync triggered
    ↓
Firebase Services
    ↓
Firestore Database
    ↓
Mark synced in local DB
```

## 📁 Complete Project Structure

```
echoloop/
│
├── public/                          # Static assets
│   └── (Add favicon, manifest here)
│
├── src/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx          # Accessible button (min 48px)
│   │   │   ├── Card.jsx            # Container component
│   │   │   └── LoadingSpinner.jsx  # Loading indicator
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.jsx          # Top header with status
│   │   │   ├── Navigation.jsx      # Bottom/side navigation
│   │   │   └── Container.jsx       # Main content wrapper
│   │   │
│   │   ├── styles/
│   │   │   ├── Button.css
│   │   │   ├── Card.css
│   │   │   ├── LoadingSpinner.css
│   │   │   ├── Header.css
│   │   │   ├── Navigation.css
│   │   │   ├── Container.css
│   │   │   ├── ErrorBoundary.css
│   │   │   └── Toast.css
│   │   │
│   │   ├── ErrorBoundary.jsx       # Error boundary for safety
│   │   ├── ProtectedRoute.jsx      # Route protection component
│   │   └── Toast.jsx               # Toast notifications
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Login.jsx           # Phone + OTP login
│   │   │   └── RoleSelection.jsx   # Role selection + setup
│   │   │
│   │   ├── resident/
│   │   │   ├── Dashboard.jsx       # Resident home page
│   │   │   └── ReportEntry.jsx     # Submit contributions
│   │   │
│   │   ├── community/
│   │   │   ├── Overview.jsx        # Community stats
│   │   │   ├── BlockView.jsx       # (Placeholder)
│   │   │   └── HouseDetails.jsx    # (Placeholder)
│   │   │
│   │   └── styles/
│   │       ├── Auth.css
│   │       ├── RoleSelection.css
│   │       ├── Dashboard.css
│   │       └── ReportEntry.css
│   │
│   ├── contexts/
│   │   ├── AuthContext.jsx         # Auth state management
│   │   └── OfflineContext.jsx      # Offline status
│   │
│   ├── services/
│   │   ├── firebase.js             # Firebase operations
│   │   └── offlineStorage.js       # Dexie + LocalStorage
│   │
│   ├── hooks/
│   │   ├── useOfflineSync.js       # Sync hook
│   │   └── useVoiceInput.js        # Voice input hook
│   │
│   ├── utils/
│   │   ├── constants.js            # App constants
│   │   └── helpers.js              # Utility functions
│   │
│   ├── styles/
│   │   ├── App.css                 # Global styles
│   │   └── ErrorBoundary.css
│   │
│   ├── App.jsx                     # Root component with routing
│   └── main.jsx                    # Entry point
│
├── .env.example                    # Environment template
├── .env.local                      # Local environment (git ignored)
├── .eslintrc.json                  # ESLint config
├── .prettierrc                     # Prettier config
├── .gitignore                      # Git ignore rules
│
├── vite.config.js                  # Vite configuration
├── firebase.json                   # Firebase config
├── firestore.rules                 # Firestore security rules
│
├── index.html                      # HTML entry point
├── package.json                    # Dependencies
├── package-lock.json               # Lock file
│
├── README.md                       # Project README
├── SETUP_GUIDE.md                  # Setup instructions
├── ARCHITECTURE.md                 # This file
│
└── dist/                           # Build output (git ignored)
    ├── index.html
    ├── assets/
    │   ├── index-*.js
    │   └── index-*.css
    └── favicon.ico
```

## 🔄 Component Hierarchy

```
App
├── ErrorBoundary
│   └── Router
│       ├── AuthProvider
│       │   └── OfflineProvider
│       │       └── MainApp
│       │           ├── Routes
│       │           │   ├── / (Login)
│       │           │   ├── /role-selection (RoleSelection)
│       │           │   ├── /resident/* (ProtectedRoute)
│       │           │   │   ├── /resident/dashboard (Dashboard)
│       │           │   │   └── /resident/report (ReportEntry)
│       │           │   └── /community/* (ProtectedRoute)
│       │           │       └── /community/overview (Overview)
│       │           │
│       │           ├── Navigation (conditional)
│       │           │   ├── Navigation Item
│       │           │   ├── Navigation Item
│       │           │   └── Navigation Item
│       │           │
│       │           └── ToastContainer
│       │               └── Toast (multiple)
│       │
│       └── Page Components
│           ├── Header
│           │   ├── Title
│           │   ├── Status Indicator
│           │   └── Sync Status
│           │
│           ├── Container
│           │   ├── Card
│           │   │   ├── Button
│           │   │   ├── Form Input
│           │   │   └── Content
│           │   │
│           │   ├── Card
│           │   └── Card
│           │
│           └── Navigation (at bottom)
```

## 🔐 Security Architecture

### Authentication Flow

```
1. User enters phone number
   ↓
2. App validates format (10 digits)
   ↓
3. Firebase sends OTP via SMS
   ↓
4. User enters OTP
   ↓
5. Firebase verifies OTP
   ↓
6. Session created (auth token)
   ↓
7. User completes setup (name, role, address)
   ↓
8. User document created in Firestore
   ↓
9. Redirect to role-specific dashboard
```

### Authorization Flow

```
Protected Route
    ↓
Check Auth Context
    ├─ Not authenticated → Redirect to login
    ├─ No user doc → Redirect to setup
    └─ Has role but doesn't match → Redirect to correct dashboard
    ↓
Allow access to page
```

### Firestore Security Rules

```javascript
// Users collection
- Users can read/write own document
- Community heads can read all users

// Reports collection
- Users can create reports
- Users can read own reports
- Community heads can read all reports

// Blocks/Houses collections
- Residents can read own block/house
- Community heads can read/write all

// Tasks collection
- All authenticated users can read
- Only community heads can write
```

## 💾 Data Models

### Users Collection
```javascript
{
  id: string (uid),
  name: string,
  phone: string,
  role: "resident" | "community_head",
  houseNumber: string (residents only),
  blockId: string,
  credits: number,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Blocks Collection
```javascript
{
  id: string,
  name: string,
  houses: string[],
  avgCredits: number,
  stats: {
    totalResidents: number,
    totalReports: number,
    totalCredits: number
  }
}
```

### Houses Collection
```javascript
{
  id: string,
  blockId: string,
  residents: string[] (user ids),
  totalCredits: number,
  lastReport: timestamp | null
}
```

### Reports Collection
```javascript
{
  id: string,
  userId: string,
  houseId: string,
  type: "waste_collection" | "community_work" | "volunteer_hours" | "resources_shared",
  amount: number,
  description: string,
  photos: string[] (URLs),
  status: "pending" | "approved" | "rejected",
  createdAt: timestamp,
  updatedAt: timestamp,
  synced: boolean
}
```

### Tasks Collection
```javascript
{
  id: string,
  title: string,
  category: string,
  points: number,
  frequency: "daily" | "weekly" | "monthly" | "one-time",
  description: string
}
```

## 🌐 API/Service Layer

### Firebase Services (firebase.js)

**Authentication:**
- `setupRecaptchaVerifier(elementId)` - Setup reCAPTCHA
- `signInWithPhone(phoneNumber, appVerifier)` - Send OTP
- `verifyOTP(confirmationResult, code)` - Verify OTP
- `signOut()` - Sign out user

**User Operations:**
- `createUserDoc(userId, userData)` - Create user
- `getUserDoc(userId)` - Get user document
- `updateUserDoc(userId, updates)` - Update user

**Report Operations:**
- `createReport(reportData)` - Create new report
- `getUserReports(userId)` - Get user's reports

**Data Retrieval:**
- `getHousesByBlock(blockId)` - Get houses in block
- `getAllTasks()` - Get all tasks
- `getAllBlocks()` - Get all blocks

### Offline Storage Services (offlineStorage.js)

**Report Cache:**
- `saveReportOffline(reportData)` - Save report locally
- `getOfflineReports(userId)` - Get unsync'd reports
- `getAllCachedReports(userId)` - Get all cached reports
- `markReportSynced(reportId)` - Mark as synced

**Sync Queue:**
- `addToSyncQueue(item)` - Add to queue
- `getSyncQueue()` - Get queue items
- `removeFromSyncQueue(queueId)` - Remove from queue
- `clearSyncQueue()` - Clear entire queue

**Cache Layers:**
- User cache: `cacheUserData()`, `getCachedUserData()`
- House cache: `cacheHouseData()`, `getCachedHouseData()`
- Block cache: `cacheBlockData()`, `getCachedBlockData()`

**Storage Methods:**
- `getLocalStorage(key)`, `setLocalStorage(key, value)`
- `getSessionStorage(key)`, `setSessionStorage(key, value)`

## 🎣 Hooks Documentation

### useAuth()
```javascript
{
  user,                     // Firebase auth user
  userDoc,                  // User document from Firestore
  isLoading,                // Loading state
  error,                    // Error message
  isAuthenticated,          // Boolean
  isResidentUser,           // Boolean
  isCommunityHeadUser,      // Boolean
  signOut(),                // Function
  updateUserDoc(newData)    // Function
}
```

### useOffline()
```javascript
{
  isOnlineMode,             // Boolean
  syncingStatus,            // 'idle' | 'syncing' | 'error' | 'success'
  pendingItemsCount,        // Number
  updatePendingCount(n),    // Function
  updateSyncStatus(status)  // Function
}
```

### useOfflineSync()
```javascript
{
  syncReport(report),       // Sync single report
  syncAllReports(),         // Sync all pending
  getPendingCount()         // Get count of pending items
}
```

### useToast()
```javascript
{
  toasts,                   // Array of toast objects
  addToast(msg, type, duration),
  removeToast(id),
  success(msg, duration),
  error(msg, duration),
  info(msg, duration),
  warning(msg, duration)
}
```

### useVoiceInput()
```javascript
{
  isListening,              // Boolean
  transcript,               // String
  interimTranscript,        // String
  error,                    // Error message
  isSupported,              // Boolean
  startListening(),         // Function
  stopListening(),          // Function
  clearTranscript(),        // Function
  reset()                   // Function
}
```

## 🎨 Styling System

### CSS Architecture

```
App.css (Global)
├── Base styles
├── Typography
├── Form elements
├── Accessibility
├── Dark mode
└── Print styles

Component CSS
├── Button.css
├── Card.css
├── LoadingSpinner.css
├── Header.css
├── Navigation.css
├── Container.css
├── ErrorBoundary.css
└── Toast.css

Page CSS
├── Auth.css
├── RoleSelection.css
├── Dashboard.css
└── ReportEntry.css
```

### Design Tokens

**Colors (WCAG AAA):**
- Primary: `#2563eb`
- Success: `#10b981`
- Error: `#dc2626`
- Warning: `#f59e0b`
- Text: `#1f2937`
- Background: `#ffffff`

**Spacing:**
- Base: 0.25rem (4px)
- xs: 0.5rem
- sm: 0.75rem
- md: 1rem
- lg: 1.5rem
- xl: 2rem

**Breakpoints:**
- Mobile: 480px
- Tablet: 768px
- Desktop: 1024px

## 🔄 State Management

### Auth Context
```javascript
- Maintains authentication state
- Manages user document
- Handles sign out
- Caches user data locally
```

### Offline Context
```javascript
- Tracks online/offline status
- Manages sync status
- Tracks pending items count
- Updates sync progress
```

### Local Storage
```javascript
SESSION: {
  echoloop_auth_user: { uid, phone }
}

LOCAL: {
  echoloop_preferences: { theme, language }
  echoloop_sync_queue: [...]
}

INDEXED_DB (Dexie):
  reports,
  users,
  houses,
  blocks,
  syncQueue
```

## 🔌 Offline Architecture Details

### How Offline Works

1. **Detection:** `navigator.onLine` detects connection
2. **Local Save:** When offline, reports saved to IndexedDB
3. **Queue Creation:** Offline action added to sync queue
4. **UI Feedback:** Visual indicator shows offline state
5. **Auto-Sync:** When online, sync triggered automatically
6. **Conflict Resolution:** Last-write-wins strategy

### Sync Queue Structure
```javascript
{
  id: number,
  type: "CREATE_REPORT" | "UPDATE_REPORT" | "DELETE_REPORT",
  data: object,
  timestamp: Date,
  status: "pending" | "synced" | "failed"
}
```

### IndexedDB Structure
```javascript
Database: echoloopDB
Collections:
  - reports: { key: 'id', indexes: ['userId', 'houseId', 'createdAt'] }
  - users: { key: 'userId' }
  - houses: { key: 'houseId' }
  - blocks: { key: 'blockId' }
  - syncQueue: { key: 'id', indexes: ['timestamp'] }
```

## 🚀 Deployment Architecture

### Local Development
```
npm run dev
→ Vite dev server on localhost:5173
→ Hot module reloading enabled
→ Source maps available
→ ESLint checking
```

### Production Build
```
npm run build
→ Vite build with terser minification
→ Code splitting
→ CSS minification
→ Assets optimization
→ dist/ folder created
```

### Firebase Hosting
```
firebase deploy
→ dist/ uploaded to Firebase
→ CDN distribution
→ Automatic HTTPS
→ Global edge locations
→ SPA routing configured
```

## 📊 Performance Considerations

### Bundle Size
- React: ~42kb (gzipped)
- Firebase: ~80kb (gzipped)
- Dexie: ~15kb (gzipped)
- App code: ~100kb (gzipped)
- **Total: ~237kb gzipped**

### Optimization Strategies
1. Code splitting by route (Vite auto)
2. Lazy loading components
3. Image optimization (WebP)
4. CSS minification (Vite)
5. JavaScript minification (Terser)
6. Cache headers configuration

### Performance Metrics
- First Contentful Paint: < 2s
- Largest Contentful Paint: < 3s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

## 🧪 Testing Considerations

### Unit Tests (TODO)
- Utility functions
- Helper functions
- Context operations

### Integration Tests (TODO)
- Auth flow
- Offline sync
- Firebase operations

### E2E Tests (TODO)
- Complete user journeys
- Offline scenarios
- Multi-step workflows

## 📱 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: Same as desktop
- IE 11: Not supported

## 🔄 Future Architecture Improvements

1. **Code Splitting**
   - Lazy load pages
   - Lazy load heavy components
   - Separate Firebase bundle

2. **Worker Threads**
   - Sync in service worker
   - Encryption in worker

3. **Service Worker**
   - Offline page
   - Background sync
   - Push notifications

4. **GraphQL** (Optional)
   - Replace REST-like queries
   - Reduce data transfer

5. **PWA**
   - Web app manifest
   - Install prompt
   - App icon

---

**Last Updated:** April 2026
**Version:** 1.0.0
