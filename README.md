# Echoloop - Community Resource Tracking System

A modern, offline-first community resource tracking application built with React 18, Vite, and Firebase. Designed for low-literacy users with accessibility-first approach.

## 🌟 Features

- **Offline-First Architecture**: Works seamlessly offline with automatic sync when reconnected
- **Role-Based Access**: Separate workflows for residents and community heads
- **Phone-Based Authentication**: Simple OTP-based login for accessibility
- **Real-time Sync**: Automatic synchronization of offline data when online
- **Responsive Design**: Touch-friendly UI with 48px+ touch targets
- **High Contrast**: WCAG AAA compliant colors and layouts
- **IndexedDB Caching**: Local storage with Dexie for offline persistence
- **Progressive Web App Ready**: Works on mobile and desktop

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Firebase Firestore
- **State Management**: React Context API
- **Offline Storage**: Dexie (IndexedDB) + LocalStorage
- **Authentication**: Firebase Phone Authentication
- **Styling**: CSS3 with accessibility support
- **Code Quality**: ESLint + Prettier

## 📋 Project Structure

```
src/
├── components/
│   ├── common/              # Reusable components (Button, Card, LoadingSpinner)
│   ├── layout/              # Layout components (Header, Navigation, Container)
│   ├── ProtectedRoute.jsx   # Route protection based on auth/role
│   └── styles/              # Component-specific CSS
├── pages/
│   ├── auth/                # Login, RoleSelection
│   ├── resident/            # Resident-specific pages (Dashboard, ReportEntry)
│   ├── community/           # Community head pages (Overview, etc.)
│   └── styles/              # Page-specific CSS
├── contexts/
│   ├── AuthContext.jsx      # Authentication state management
│   └── OfflineContext.jsx   # Offline/online status management
├── services/
│   ├── firebase.js          # Firebase configuration and operations
│   └── offlineStorage.js    # Dexie database and local storage
├── hooks/
│   ├── useOfflineSync.js    # Sync offline data when online
│   └── useVoiceInput.js     # Voice input for accessibility
├── utils/
│   ├── constants.js         # App-wide constants
│   ├── helpers.js           # Utility functions
├── styles/
│   └── App.css              # Global styles
├── App.jsx                  # Main app component with routing
└── main.jsx                 # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm
- Firebase project with:
  - Firestore database
  - Phone authentication enabled
  - Web app registered

### Installation

1. **Clone the repository**

```bash
cd Echoloop
```

2. **Install dependencies**

```bash
npm install
```

3. **Setup Firebase**

   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project or use existing one
   - Enable Firestore Database in test mode (or setup security rules)
   - Enable Phone Authentication in Authentication providers
   - Copy your Firebase config

4. **Configure environment variables**

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Firebase credentials:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_OFFLINE_ENABLED=true
```

5. **Setup Firebase Firestore Collections**

Create the following collections in Firestore with sample data:

```javascript
// users collection
{
  id: "user123",
  name: "John Doe",
  phone: "+919876543210",
  role: "resident", // or "community_head"
  houseNumber: "A-101",
  blockId: "block-a",
  credits: 150,
  createdAt: timestamp,
  updatedAt: timestamp
}

// blocks collection
{
  id: "block-a",
  name: "Block A",
  houses: ["house-1", "house-2"],
  avgCredits: 120,
  stats: { ... }
}

// tasks collection
{
  id: "task-1",
  title: "Waste Collection",
  category: "waste",
  points: 10,
  frequency: "weekly"
}
```

6. **Start development server**

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## 📱 Usage

### For Residents

1. **Login**: Enter 10-digit phone number
2. **Verify**: Enter OTP received via SMS
3. **Setup**: Provide name, house number, and block
4. **Dashboard**: View credits and contribution history
5. **Report**: Submit resource contributions offline
6. **Auto-sync**: Reports sync automatically when online

### For Community Heads

1. **Login**: Same as residents
2. **Setup**: Provide name (block optional)
3. **Overview**: View all community stats
4. **Reports**: Review resident contributions
5. **Blocks**: Manage block data

## 🔧 Available Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format
```

## 🔐 Firebase Security Rules

The app includes pre-configured Firestore security rules (`firestore.rules`) that enforce:

- **Users**: Can read/write own document; community heads can read all
- **Houses**: Residents can read their own; community heads can read all
- **Reports**: Users can create/read own; community heads can read all
- **Tasks**: All authenticated users can read; only community heads can write

Deploy rules:
```bash
firebase deploy --only firestore:rules
```

## 🧪 Testing

### Test Credentials

For development with Firebase emulator:
```bash
firebase emulators:start
```

### Test Phone Numbers (Firebase)
- Firebase provides test phone numbers when using development mode
- Use `+919876543210` as test number (requires config)

## 📊 Offline Architecture

### How It Works

1. **Offline Detection**: App detects connection via `navigator.onLine`
2. **Local Caching**: IndexedDB stores user data and sync queue
3. **Report Queue**: Offline reports saved in Dexie
4. **Auto-Sync**: When online, reports sync to Firestore
5. **Conflict Resolution**: Last-write-wins strategy

### Data Flow

```
User Action (Offline)
    ↓
Save to IndexedDB (Dexie)
    ↓
Add to Sync Queue
    ↓
Show Visual Indicator
    ↓
[Connection Restored]
    ↓
Check Sync Queue
    ↓
Sync to Firestore
    ↓
Mark Synced
    ↓
Update UI
```

## ♿ Accessibility Features

- **Large Touch Targets**: Min 48px for all interactive elements
- **WCAG AAA Compliance**: High contrast color scheme
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and roles
- **Voice Input**: Built-in voice input for accessibility
- **Responsive**: Works on all screen sizes
- **Offline Support**: Continues working without internet

## 🎨 Styling System

### Color Palette (WCAG AAA)

- **Primary**: `#2563eb` (Blue)
- **Success**: `#10b981` (Green)
- **Error**: `#dc2626` (Red)
- **Warning**: `#f59e0b` (Amber)
- **Text**: `#1f2937` (Dark Gray)
- **Background**: `#ffffff` / `#f9fafb` (Light)

### Responsive Breakpoints

- Mobile: 480px
- Tablet: 768px
- Desktop: 1024px

## 🐛 Troubleshooting

### Firebase Connection Issues

```bash
# Check Firebase configuration
# Verify .env.local has correct credentials
# Test connection in browser console:
# import { db } from './services/firebase'
# console.log(db)
```

### Offline Sync Not Working

1. Check IndexedDB in DevTools (Application → IndexedDB)
2. Verify online status indicator
3. Check browser console for errors
4. Manually trigger sync: `useOfflineSync().syncAllReports()`

### Authentication Issues

- Verify phone auth is enabled in Firebase
- Check reCAPTCHA configuration
- Test with Firebase test numbers
- Clear browser cookies and try again

### Performance Issues

1. Check Network tab in DevTools
2. Reduce number of cached reports
3. Clear IndexedDB if too large
4. Check for memory leaks in React DevTools

## 📚 Documentation

### Component Documentation

Each component includes PropTypes and JSDoc comments. Example:

```javascript
/**
 * Button component - accessible button with large touch targets
 * @param {string} variant - Button style variant
 * @param {string} size - Button size (small, medium, large)
 * @param {boolean} disabled - Whether button is disabled
 */
```

### API Documentation

See individual files for detailed API docs:

- `firebase.js`: Firebase operations
- `offlineStorage.js`: IndexedDB operations
- `hooks/useOfflineSync.js`: Sync functionality

## 🤝 Contributing

1. Follow ESLint rules (`npm run lint`)
2. Format code with Prettier (`npm run format`)
3. Use meaningful commit messages
4. Test changes thoroughly
5. Update documentation

## 📝 License

MIT License - See LICENSE file for details

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section
2. Review Firebase documentation
3. Check browser console for errors
4. Test in incognito/private mode

## 🎯 Roadmap

- [ ] Photo/video capture for reports
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] SMS notifications
- [ ] Leaderboards and gamification
- [ ] Multi-language support
- [ ] Biometric authentication
- [ ] Report templates
- [ ] Bulk operations
- [ ] Export reports (PDF/CSV)

## 🔔 Important Notes

1. **Phone Authentication**: Requires valid phone number and SMS delivery
2. **Firebase Costs**: Monitor usage for production deployment
3. **Data Privacy**: Ensure compliance with local data protection laws
4. **Security**: Always use production Firebase rules in production
5. **Backup**: Regularly backup Firestore data
