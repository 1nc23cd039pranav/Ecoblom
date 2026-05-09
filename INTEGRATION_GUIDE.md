# Integration Guide - Next Steps

This guide provides step-by-step instructions to integrate all the created services and components into the Echoloop application. Follow these steps in order.

---

## Phase 1: Core Infrastructure (Day 1)

### 1.1 Register Service Worker in main.jsx

**File**: `src/main.jsx`

Add this code after `ReactDOM.createRoot()`:

```javascript
// After app mounting
window.addEventListener('load', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js', {
      scope: '/'
    })
    .then(registration => {
      console.log('Service Worker registered:', registration);
      
      // Check for updates every 24 hours
      setInterval(() => {
        registration.update();
      }, 24 * 60 * 60 * 1000);
    })
    .catch(error => {
      console.error('Service Worker registration failed:', error);
    });
  }
  
  // Initialize analytics
  import('./services/analyticsService').then(module => {
    module.default.initAnalytics();
  });
});

// Detect online/offline status
window.addEventListener('online', () => {
  console.log('Back online');
  document.dispatchEvent(new Event('sync-queue'));
});

window.addEventListener('offline', () => {
  console.log('Gone offline');
});
```

**Why**: Service workers won't register until app is loaded. Analytics needs early initialization for event tracking.

---

### 1.2 Initialize Localization Service

**File**: `src/main.jsx` (same file, before app render)

Add at the top of main.jsx:

```javascript
import localizationService from './services/localizationService';

// Initialize localization on app start
const savedLanguage = localStorage.getItem('appLanguage') || 'en';
localizationService.initLocalization(savedLanguage);

// Store language choice
window.changeAppLanguage = (language) => {
  localizationService.initLocalization(language);
  localStorage.setItem('appLanguage', language);
  // Force re-render
  window.location.reload();
};
```

**Why**: All components will use translations, so must initialize early.

---

### 1.3 Create Error Boundary Component

**File**: `src/components/ErrorBoundary.jsx`

```javascript
import React from 'react';
import analyticsService from '../services/analyticsService';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    analyticsService.captureException(error, {
      componentStack: errorInfo.componentStack,
      context: 'ErrorBoundary'
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px',
          textAlign: 'center',
          backgroundColor: '#fee',
          borderRadius: '8px',
          margin: '20px'
        }}>
          <h2>⚠️ Something went wrong</h2>
          <p>We've been notified. Please try refreshing the page.</p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Refresh Page
          </button>
          {process.env.NODE_ENV === 'development' && (
            <pre style={{ textAlign: 'left', marginTop: '20px' }}>
              {this.state.error?.toString()}
            </pre>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

**Why**: Catches React errors and logs to Sentry for monitoring.

---

### 1.4 Wrap App with Error Boundary

**File**: `src/App.jsx` (or main layout)

```javascript
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      {/* Existing app content */}
    </ErrorBoundary>
  );
}
```

**Why**: All errors inside will be caught and logged.

---

## Phase 2: UI Components (Day 1-2)

### 2.1 Create Nudge Notification Component

**File**: `src/components/NudgeNotification.jsx`

```javascript
import React, { useState, useEffect } from 'react';
import analyticsService from '../services/analyticsService';
import localizationService from '../services/localizationService';
import './NudgeNotification.css';

function NudgeNotification({ nudge, onClose, onAction }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Auto-dismiss after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  if (!isVisible || !nudge) return null;

  const handleAction = () => {
    analyticsService.logEvent('nudge_clicked', {
      nudge_type: nudge.type,
      nudge_id: nudge.id
    });
    onAction(nudge);
    setIsVisible(false);
  };

  const handleDismiss = () => {
    analyticsService.logEvent('nudge_dismissed', {
      nudge_type: nudge.type,
      nudge_id: nudge.id
    });
    setIsVisible(false);
    onClose();
  };

  return (
    <div className="nudge-container">
      <div className={`nudge-notification nudge-${nudge.type}`}>
        <div className="nudge-icon">{nudge.icon}</div>
        <div className="nudge-content">
          <h3 className="nudge-title">{nudge.title}</h3>
          <p className="nudge-message">{nudge.message}</p>
        </div>
        <div className="nudge-actions">
          {nudge.action && (
            <button className="nudge-action-btn" onClick={handleAction}>
              {nudge.action}
            </button>
          )}
          <button className="nudge-close-btn" onClick={handleDismiss}>
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default NudgeNotification;
```

**File**: `src/components/NudgeNotification.css`

```css
.nudge-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  max-width: 400px;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.nudge-notification {
  display: flex;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  background: white;
  border-left: 4px solid #007bff;
}

.nudge-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.nudge-content {
  flex: 1;
}

.nudge-title {
  margin: 0 0 4px 0;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.nudge-message {
  margin: 0;
  font-size: 13px;
  color: #666;
  line-height: 1.4;
}

.nudge-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.nudge-action-btn {
  padding: 6px 12px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}

.nudge-action-btn:hover {
  background: #0056b3;
}

.nudge-close-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #999;
  cursor: pointer;
  padding: 0;
}

.nudge-close-btn:hover {
  color: #333;
}

/* Nudge type variations */
.nudge-daily_reminder {
  border-left-color: #17a2b8;
}

.nudge-streak_celebration {
  border-left-color: #ffc107;
  background: #fffef0;
}

.nudge-below_average_tip {
  border-left-color: #fd7e14;
}

.nudge-social_proof_count {
  border-left-color: #28a745;
}

.nudge-milestone {
  border-left-color: #e83e8c;
  background: #fff0f5;
}

/* Mobile */
@media (max-width: 600px) {
  .nudge-container {
    left: 10px;
    right: 10px;
    max-width: none;
  }
}
```

**Why**: Nudges are displayed as dismissible toasts with analytics tracking.

---

### 2.2 Create Language Switcher Component

**File**: `src/components/LanguageSwitcher.jsx`

```javascript
import React, { useState } from 'react';
import localizationService from '../services/localizationService';
import analyticsService from '../services/analyticsService';
import './LanguageSwitcher.css';

function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' }
  ];

  const currentLang = localStorage.getItem('appLanguage') || 'en';
  const currentLanguage = languages.find(l => l.code === currentLang);

  const handleLanguageChange = (language) => {
    analyticsService.logEvent('language_changed', {
      old_language: currentLang,
      new_language: language.code
    });

    localizationService.initLocalization(language.code);
    localStorage.setItem('appLanguage', language.code);
    setIsOpen(false);
    
    // Reload to apply language
    window.location.reload();
  };

  return (
    <div className="language-switcher">
      <button 
        className="language-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="Change language"
      >
        {currentLanguage?.flag} {currentLanguage?.name}
      </button>

      {isOpen && (
        <div className="language-dropdown">
          {languages.map(lang => (
            <button
              key={lang.code}
              className={`language-option ${lang.code === currentLang ? 'active' : ''}`}
              onClick={() => handleLanguageChange(lang)}
            >
              <span className="flag">{lang.flag}</span>
              <span className="name">{lang.name}</span>
              {lang.code === currentLang && <span className="checkmark">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
```

**File**: `src/components/LanguageSwitcher.css`

```css
.language-switcher {
  position: relative;
  display: inline-block;
}

.language-btn {
  padding: 8px 12px;
  background: none;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  display: flex;
  align-items: center;
  gap: 6px;
}

.language-btn:hover {
  border-color: #007bff;
  color: #007bff;
}

.language-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 4px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 100;
  min-width: 150px;
}

.language-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: none;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;
  color: #333;
  font-size: 14px;
}

.language-option:hover {
  background: #f5f5f5;
}

.language-option.active {
  background: #e7f0ff;
  color: #007bff;
}

.language-option .flag {
  font-size: 18px;
}

.language-option .name {
  flex: 1;
}

.language-option .checkmark {
  color: #007bff;
  font-weight: bold;
}
```

**Why**: Users can switch between 3 languages with instant UI update.

---

### 2.3 Integrate Nudges into Dashboard

**File**: `src/pages/resident/Dashboard.jsx` (modify existing)

Add this at the top:

```javascript
import { useState, useEffect } from 'react';
import NudgeNotification from '../../components/NudgeNotification';
import behaviorNudgeEngine from '../../services/behaviorNudgeEngine';
import analyticsService from '../../services/analyticsService';
```

Add to component state:

```javascript
const [currentNudge, setCurrentNudge] = useState(null);
const [userStats, setUserStats] = useState(null);
const [blockStats, setBlockStats] = useState(null);

useEffect(() => {
  // Fetch user statistics
  const fetchUserStats = async () => {
    try {
      // Your existing stats fetching logic
      const stats = { /* ... */ };
      setUserStats(stats);

      // Generate nudge
      const nudge = behaviorNudgeEngine.generateNudge(
        stats,
        blockStats,
        stats.lastReportTime
      );

      if (nudge) {
        setCurrentNudge(nudge);
        analyticsService.logEvent('nudge_displayed', {
          nudge_type: nudge.type,
          user_segment: 'resident'
        });
      }
    } catch (error) {
      console.error('Error generating nudge:', error);
    }
  };

  fetchUserStats();
}, []);

// Handle nudge action
const handleNudgeAction = (nudge) => {
  if (nudge.type === 'first_report_bonus' || nudge.type.includes('milestone')) {
    // Redirect to report entry
    navigate('/resident/report');
  } else if (nudge.type.includes('tip')) {
    // Show tips modal
    // Implementation depends on your UI
  }
};

const handleNudgeDismiss = () => {
  setCurrentNudge(null);
};
```

Add to JSX:

```javascript
return (
  <>
    {currentNudge && (
      <NudgeNotification 
        nudge={currentNudge}
        onClose={handleNudgeDismiss}
        onAction={handleNudgeAction}
      />
    )}
    {/* Rest of existing dashboard JSX */}
  </>
);
```

**Why**: Dashboard shows nudges to encourage user engagement.

---

### 2.4 Add Language Switcher to Header

**File**: `src/components/Header.jsx` (modify existing)

Add import:

```javascript
import LanguageSwitcher from './LanguageSwitcher';
```

Add to JSX (in header):

```javascript
<div className="header-actions">
  <LanguageSwitcher />
  {/* Existing actions */}
</div>
```

Add CSS:

```css
.header-actions {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-left: auto;
}
```

**Why**: Users can switch languages from any page.

---

## Phase 3: Analytics Integration (Day 2)

### 3.1 Track Report Submission

**File**: `src/pages/resident/ReportEntry.jsx` (modify)

Add to report submission handler:

```javascript
const handleSubmit = async (reportData) => {
  try {
    // Existing submission logic
    await submitReport(reportData);

    // Track analytics
    analyticsService.logEvent('report_submitted', {
      category: reportData.category,
      amount: reportData.amount,
      source: reportData.source || 'manual',
      credits_earned: reportData.creditsEarned,
      online_status: navigator.onLine ? 'online' : 'offline'
    });

    // Track custom metric
    analyticsService.trackCustomMetric('reports_submitted_daily', 1);

  } catch (error) {
    analyticsService.captureException(error, {
      context: 'report_submission',
      reportData
    });
  }
};
```

**Why**: Track user behavior for analytics dashboard.

---

### 3.2 Track Voice Input Usage

**File**: `src/services/voiceParsing.js` (modify)

At end of parseVoiceTranscript function:

```javascript
// Add this inside parseVoiceTranscript function
import analyticsService from './analyticsService';

// After successful parsing
analyticsService.logEvent('voice_input_used', {
  confidence: confidenceScore,
  language: detectedLanguage,
  duration_ms: duration,
  success: true
});

// On error
analyticsService.logEvent('voice_input_failed', {
  error: error.message,
  language: attemptedLanguage,
  duration_ms: duration
});
```

**Why**: Track voice adoption for engagement metrics.

---

### 3.3 Track Dashboard Views

**File**: `src/pages/community/CommunityOverview.jsx` (modify)

Add to useEffect:

```javascript
import analyticsService from '../../services/analyticsService';

useEffect(() => {
  const startTime = performance.now();

  // Existing data fetch logic
  
  const loadTime = performance.now() - startTime;
  analyticsService.logEvent('dashboard_viewed', {
    user_type: 'community_head',
    load_time_ms: Math.round(loadTime)
  });

  analyticsService.logTiming('community_overview_load', Math.round(loadTime));
}, []);
```

**Why**: Track dashboard performance and engagement.

---

## Phase 4: Offline Features (Day 3)

### 4.1 Implement Sync Status Indicator

**File**: `src/components/SyncStatus.jsx`

```javascript
import React, { useState, useEffect } from 'react';
import './SyncStatus.css';

function SyncStatus() {
  const [syncStatus, setSyncStatus] = useState('synced');
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    const updateStatus = async () => {
      const isOnline = navigator.onLine;
      
      if (!isOnline) {
        setSyncStatus('offline');
        // Count pending reports
        const db = window.db; // Dexie instance
        const pending = await db.syncQueue.toArray();
        setPendingCount(pending.length);
      } else {
        setSyncStatus('synced');
        setPendingCount(0);
      }
    };

    updateStatus();
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    
    // Check sync status periodically
    const interval = setInterval(updateStatus, 10000);

    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
      clearInterval(interval);
    };
  }, []);

  const statusMessages = {
    synced: { icon: '✓', label: 'Synced', color: '#28a745' },
    syncing: { icon: '⟳', label: 'Syncing...', color: '#ffc107' },
    offline: { icon: '⊘', label: `Offline (${pendingCount} pending)`, color: '#dc3545' }
  };

  const status = statusMessages[syncStatus];

  return (
    <div className="sync-status" style={{ color: status.color }}>
      <span className="sync-icon">{status.icon}</span>
      <span className="sync-label">{status.label}</span>
    </div>
  );
}

export default SyncStatus;
```

**File**: `src/components/SyncStatus.css`

```css
.sync-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(0, 0, 0, 0.05);
}

.sync-icon {
  font-weight: bold;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

**Why**: Users see real-time sync status.

---

### 4.2 Add Sync Status to Header

**File**: `src/components/Header.jsx`

Add import:

```javascript
import SyncStatus from './SyncStatus';
```

Add to JSX:

```javascript
<SyncStatus />
```

**Why**: Always visible indicator of app state.

---

## Phase 5: Testing & Verification (Day 3-4)

### 5.1 Run Tests

```bash
# Run all tests
npm run test

# Run with coverage
npm run test:coverage

# Watch mode for development
npm run test:watch
```

**Expected output:**
- >80% code coverage
- All tests passing
- No warnings

---

### 5.2 Build & Check Bundle Size

```bash
npm run build

# Output should show:
# ✓ 123 modules transformed
# ✓ built in 5.23s
# dist/index.html                     2.00 kB
# dist/assets/index-xxxxx.js        450.00 kB
# dist/assets/index-xxxxx.css        80.00 kB
```

**Target:** < 600KB total gzipped

---

### 5.3 Verify Performance

```bash
# Install Lighthouse globally
npm install -g @lhci/cli@^0.8.0

# Run Lighthouse audit
lhci autorun

# Expected scores:
# Performance: >90
# Accessibility: >95
# Best Practices: >90
# SEO: >90
```

---

### 5.4 Seed Sample Data

```bash
# Generate sample data
npm run seed

# Verify in Firebase Console:
# - 5 blocks created
# - 50 houses created
# - 200+ reports created
# - All timestamps distributed across 30 days
```

---

## Phase 6: Deployment (Day 4-5)

### 6.1 Configure Firebase Project

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize project
firebase init

# Select:
# - Hosting
# - Firestore
# - Cloud Functions (optional)
# - Emulators (for local testing)
```

---

### 6.2 Deploy to Hosting

```bash
# Build
npm run build

# Deploy
firebase deploy --only hosting

# Output:
# ✓ Deploy complete!
# Hosting URL: https://your-project.web.app
```

---

### 6.3 Setup Monitoring

1. **Sentry Dashboard**:
   - Create project at https://sentry.io
   - Copy DSN to .env.production
   - Errors will auto-report

2. **Firebase Analytics**:
   - View events in Firebase Console
   - Set up custom alerts
   - Create dashboards

---

## Phase 7: Post-Launch (Day 5+)

### 7.1 Monitor Error Rates

Watch Sentry dashboard for:
- New errors appearing
- Error rate trends
- User impact

---

### 7.2 Monitor Performance

Check Firebase Analytics for:
- Daily Active Users (DAU)
- Session duration
- Report submission rate
- Voice input adoption

---

### 7.3 User Feedback

Set up in-app feedback:

```javascript
// Add to Header or Menu
<button onClick={() => {
  const feedback = prompt('Send us feedback:');
  if (feedback) {
    analyticsService.logEvent('user_feedback_submitted', {
      text: feedback,
      page: window.location.pathname
    });
    alert('Thank you for your feedback!');
  }
}}>
  Send Feedback
</button>
```

---

## Checklist Summary

- [ ] Service worker registered ✓
- [ ] Localization initialized ✓
- [ ] Error boundary added ✓
- [ ] Nudge notification component created ✓
- [ ] Language switcher integrated ✓
- [ ] Nudges integrated into Dashboard ✓
- [ ] Analytics events tracked ✓
- [ ] Sync status indicator added ✓
- [ ] Tests passing (>80% coverage) ✓
- [ ] Build successful (<600KB) ✓
- [ ] Lighthouse scores >90 ✓
- [ ] Sample data seeded ✓
- [ ] Deployed to Firebase Hosting ✓
- [ ] Monitoring configured ✓
- [ ] Error tracking active ✓
- [ ] User feedback setup ✓

---

## Troubleshooting

**Service Worker not registering?**
- Check browser console for errors
- Verify `/service-worker.js` is accessible
- Clear browser cache and reload

**Analytics events not showing?**
- Verify Firebase project ID in .env
- Check browser DevTools Network tab
- Allow analytics permissions

**Build fails?**
- Run `npm install` to ensure deps
- Check for missing imports
- Clear `node_modules` and reinstall

**Performance issues?**
- Run Lighthouse audit
- Check Network tab for large files
- Consider code splitting

---

## Next Steps

After completing this integration guide:

1. ✅ Merge all changes to main branch
2. ✅ Create release notes
3. ✅ Announce to community
4. ✅ Monitor for 24-48 hours
5. ✅ Gather user feedback
6. ✅ Plan Phase 2 features

---

**Timeline**: 4-5 days for full integration and deployment

**Team Size**: 1-2 developers

**Estimated Effort**: 20-30 hours

---

*Integration Guide - v1.0*  
*Updated: April 29, 2026*
