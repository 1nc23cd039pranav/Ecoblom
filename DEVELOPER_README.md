# Echoloop - Developer README

## Project Overview

Echoloop is a community-driven ecological accountability platform that helps households and community heads track and celebrate resource conservation efforts. The app uses real-time data synchronization, offline-first architecture, and gamification to drive sustainable behavior change.

**Live URL**: [echoloop.app](https://echoloop.app)  
**Repository**: [github.com/SRISHTI-HACKATHON-2026/team-93](https://github.com/SRISHTI-HACKATHON-2026/team-93)

---

## Technology Stack

### Frontend
- **React 18.2.0** - Component framework
- **Vite 5.0.0** - Build tool & dev server
- **React Router DOM 6.20.0** - Client-side routing
- **Firebase 10.7.0** - Backend services

### Backend
- **Firebase Authentication** - Phone-based OTP
- **Firebase Firestore** - Real-time database
- **Firebase Storage** - Image/file storage
- **Firebase Hosting** - Deployment

### Offline & Storage
- **Dexie 3.2.4** - IndexedDB wrapper
- **Service Workers** - PWA offline support
- **Web Audio API** - Voice recording
- **Web Storage API** - Local caching

### Build & Deploy
- **npm** - Package manager
- **Firebase CLI** - Deployment tooling

---

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm 9+
- Firebase account
- Git for version control

### Quick Start

```bash
# Clone repository
git clone https://github.com/SRISHTI-HACKATHON-2026/team-93.git
cd Echoloop

# Install dependencies
npm install

# Copy environment files
cp .env.example .env.development
cp .env.example .env.production

# Update .env files with your Firebase credentials
# For development: Edit .env.development
# For production: Edit .env.production

# Start development server
npm run dev
# App runs at http://localhost:5173

# Build for production
npm run build

# Deploy to Firebase
firebase deploy
```

### Environment Setup

**Development** (`.env.development`):
```
VITE_FIREBASE_PROJECT_ID=echoloop-c1949
VITE_DEBUG_MODE=true
VITE_MOCK_DATA=true
```

**Production** (`.env.production`):
```
VITE_FIREBASE_PROJECT_ID=echoloop-prod
VITE_DEBUG_MODE=false
VITE_MOCK_DATA=false
```

---

## Project Structure

```
Echoloop/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   ├── layout/          # Layout components
│   │   └── forms/           # Form components
│   ├── pages/
│   │   ├── resident/        # Resident-facing pages
│   │   ├── community/       # Admin/community head pages
│   │   └── styles/          # Page-level CSS
│   ├── services/
│   │   ├── firebase.js      # Firebase initialization
│   │   ├── offlineStorage.js # Offline Dexie setup
│   │   ├── creditCalculation.js
│   │   ├── activityTracking.js
│   │   ├── voiceParsing.js
│   │   ├── communityAnalytics.js
│   │   ├── behaviorNudgeEngine.js
│   │   ├── localizationService.js
│   │   ├── analyticsService.js
│   │   └── exportService.js
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useOffline.js
│   │   └── useNudges.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── App.jsx
│   └── main.jsx
├── public/
│   ├── index.html
│   ├── manifest.json        # PWA manifest
│   ├── service-worker.js    # Service worker for offline
│   └── icons/              # App icons
├── tests/
│   ├── unit/               # Jest unit tests
│   ├── integration/        # Integration tests
│   └── e2e/               # Cypress E2E tests
├── docs/
│   ├── API.md
│   ├── DEPLOYMENT.md
│   └── TROUBLESHOOTING.md
├── vite.config.js
├── firebase.json
├── package.json
└── README.md
```

---

## Key Services

### 1. Credit Calculation (`creditCalculation.js`)

Calculates credits earned from reports using formula:
- Water: 0.5 credits per bucket (1 bucket = 10L)
- Waste: 15 credits per bag segregated
- Energy: 6 credits per hour conserved

```javascript
import { calculateReportCredits } from './services/creditCalculation';

const report = { type: 'water_save', amount: 5 };
const credits = calculateReportCredits(report);
// { points: 2.5, breakdown: {...}, icon: '💧' }
```

### 2. Behavior Nudge Engine (`behaviorNudgeEngine.js`)

Generates contextual notifications based on user behavior:

```javascript
import { generateDailyNudges } from './services/behaviorNudgeEngine';

const nudges = generateDailyNudges(userData, blockStats);
// Returns array of nudge objects to display
```

**Types:**
- Daily reminders
- Streak celebrations
- Milestone unlocks
- Weak area tips
- Social proof

### 3. Localization (`localizationService.js`)

Multi-language support (English, Hindi, Tamil):

```javascript
import { t, formatDate } from './services/localizationService';

const translated = t('water');  // "Water Saved"
const date = formatDate(new Date());  // Localized format
```

### 4. Analytics (`analyticsService.js`)

Tracks user events and metrics for analytics:

```javascript
import { trackReportSubmitted, trackVoiceInput } from './services/analyticsService';

trackReportSubmitted({ type: 'water_save', amount: 5 });
trackVoiceInput({ language: 'en-IN', success: true });
```

### 5. Offline Storage (`offlineStorage.js`)

IndexedDB-based offline persistence:

```javascript
import * as offlineStorage from './services/offlineStorage';

// Save report offline
await offlineStorage.saveReportOffline(reportData);

// Get all cached reports
const reports = await offlineStorage.getAllCachedReports();

// Sync when online
await offlineStorage.syncPendingReports();
```

---

## API Endpoints

### Authentication
- `POST /auth/verify-phone` - Send OTP
- `POST /auth/verify-otp` - Verify OTP and create account
- `POST /auth/logout` - Sign out

### Reports
- `POST /reports` - Submit new report
- `GET /reports/:userId` - Get user's reports
- `PUT /reports/:reportId` - Edit report
- `DELETE /reports/:reportId` - Delete report

### Community Analytics
- `GET /blocks` - Get all blocks
- `GET /blocks/:blockId` - Get block details
- `GET /houses/:houseId` - Get household details
- `GET /rankings/leaderboard` - Get leaderboard

### Export
- `POST /export/csv` - Export as CSV
- `POST /export/pdf` - Generate PDF
- `POST /export/share` - Share achievement

---

## Development Workflow

### Component Development

```jsx
// src/components/MyComponent.jsx
import React from 'react';
import './styles/MyComponent.css';

export default function MyComponent({ prop1, prop2 }) {
  return (
    <div className="my-component">
      {/* Component JSX */}
    </div>
  );
}
```

### Adding Services

```javascript
// src/services/myService.js
export function myFunction(data) {
  // Service logic
  return result;
}

export default { myFunction };
```

### Using Hooks

```jsx
import { useAuth } from '../hooks/useAuth';
import { useOffline } from '../hooks/useOffline';

function MyPage() {
  const { user, logout } = useAuth();
  const { isOffline, syncQueue } = useOffline();
  
  return (/* Component */);
}
```

---

## Testing

### Unit Tests (Jest)

```bash
npm run test
npm run test --coverage
```

**Test file pattern**: `*.test.js` or `*.spec.js`

```javascript
// __tests__/creditCalculation.test.js
import { calculateReportCredits } from '../services/creditCalculation';

describe('creditCalculation', () => {
  it('should calculate water credits correctly', () => {
    const result = calculateReportCredits({ type: 'water_save', amount: 5 });
    expect(result.points).toBe(2.5);
  });
});
```

### Integration Tests

```bash
npm run test:integration
```

Test full workflows like report submission → sync → dashboard update.

### E2E Tests (Cypress)

```bash
npm run test:e2e
npm run test:e2e:headed  # With browser UI
```

**Example**:
```javascript
// cypress/e2e/resident-flow.cy.js
describe('Resident Flow', () => {
  it('should submit report and see credits', () => {
    cy.visit('/resident/dashboard');
    cy.contains('Log Report').click();
    cy.selectCategory('water_save');
    cy.enterAmount('5');
    cy.contains('Submit').click();
    cy.contains('+2.5 credits').should('be.visible');
  });
});
```

---

## Deployment

### Firebase Hosting

```bash
# Build project
npm run build

# Deploy to Firebase
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy with functions
firebase deploy --only functions,hosting
```

### Environment-Specific Deployment

```bash
# Deploy to staging
firebase deploy --only hosting -m "Release v1.0.0"

# Deploy specific file
firebase deploy --only firestore:rules
```

---

## Performance Optimization

### Code Splitting

Routes are automatically code-split with Vite:

```jsx
import { lazy, Suspense } from 'react';

const CommunityOverview = lazy(() => 
  import('./pages/community/CommunityOverview')
);

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <CommunityOverview />
    </Suspense>
  );
}
```

### Memoization

```jsx
import { memo, useMemo } from 'react';

const HouseCard = memo(({ house }) => {
  // Component only re-renders if house prop changes
  return (...);
});

function Dashboard({ houses }) {
  const sortedHouses = useMemo(() => 
    houses.sort(...), [houses]
  );
  return (...);
}
```

### Bundle Analysis

```bash
npm run build --analyze
```

---

## Security Considerations

### Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    match /reports/{reportId} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
  }
}
```

### Input Sanitization

```javascript
import DOMPurify from 'dompurify';

function sanitizeInput(input) {
  return DOMPurify.sanitize(input);
}
```

### Environment Variables

Never commit `.env` files:
```bash
echo ".env*" >> .gitignore
```

---

## Troubleshooting

### Common Issues

**1. Build Fails**
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

**2. Firebase Auth Fails**
- Verify Firebase project ID
- Check authentication methods enabled
- Ensure Firebase rules allow anonymous auth

**3. Offline Sync Issues**
- Check IndexedDB quota
- Verify service worker registered
- Check sync events in DevTools

**4. Charts Not Rendering**
- Verify data has valid timestamps
- Check chart library imports
- Check for console errors

### Debug Mode

Enable debug logging:
```javascript
localStorage.setItem('echoloop_debug', 'true');
console.log = (...) => console.group(...);
```

---

## Contributing

### Code Style

- Use ESLint: `npm run lint`
- Format with Prettier: `npm run format`
- Follow component conventions
- Comment complex logic

### Pull Request Process

1. Create feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -m "Add my feature"`
3. Push branch: `git push origin feature/my-feature`
4. Create Pull Request on GitHub
5. Link related issue
6. Request review

### Commit Messages

```
feat: add voice input support
fix: resolve offline sync queue
docs: update deployment guide
refactor: simplify credit calculation
test: add voice parsing tests
```

---

## Resources

### Documentation
- [ARCHITECTURE.md](ARCHITECTURE.md) - System architecture
- [COMMUNITY_MONITORING_DOCS.md](COMMUNITY_MONITORING_DOCS.md) - Analytics system
- [USER_GUIDE.md](USER_GUIDE.md) - End-user documentation
- [ADMIN_GUIDE.md](ADMIN_GUIDE.md) - Community head guide

### External
- [Firebase Docs](https://firebase.google.com/docs)
- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)

### Support
- GitHub Issues: Report bugs and feature requests
- Email: dev@echoloop.app
- Slack: [Join community](https://echoloop.slack.com)

---

## License

MIT License - See LICENSE file for details

---

## Team

**Echoloop** - Built for Srishti Hackathon 2026

Team Members:
- Full-Stack Developer
- UI/UX Designer
- Community Coordinator

---

*Last Updated: April 29, 2026*  
*Version: 1.0.0*
