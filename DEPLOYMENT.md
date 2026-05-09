# Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing (`npm run test`)
- [ ] Build successful (`npm run build`)
- [ ] No console errors or warnings
- [ ] Environment variables configured
- [ ] Firebase project created
- [ ] Service worker updated
- [ ] Manifest.json updated with app metadata
- [ ] Icons prepared (192x192, 512x512, maskable versions)
- [ ] Documentation updated
- [ ] Performance optimized (Lighthouse > 90)

---

## Environment Setup

### 1. Create Firebase Project

```bash
# Login to Firebase Console
firebase login

# Create new project
firebase projects:create echoloop-prod --display-name "Echoloop Production"
```

### 2. Configure Firebase Services

**Authentication:**
- Enable Phone Number Sign-in
- Add test phone numbers for testing
- Configure custom domains (optional)

**Firestore Database:**
- Create production database
- Enable offline persistence
- Set up security rules (see firestore.rules)
- Create indexes for queries

**Storage:**
- Create storage bucket
- Configure CORS for image uploads
- Set up lifecycle rules for temp files

**Hosting:**
- Associate custom domain (optional)
- Configure SSL certificate
- Enable auto-rewrite for SPA

### 3. Set Up Environment Variables

```bash
# Copy production environment file
cp .env.production .env.production.local

# Update with production Firebase credentials
VITE_FIREBASE_PROJECT_ID=echoloop-prod
VITE_SENTRY_DSN=your_production_sentry_dsn
```

---

## Build Process

### 1. Development Build

```bash
npm run dev
# Runs on http://localhost:5173 with hot reload
```

### 2. Production Build

```bash
# Build optimized bundle
npm run build

# Output: dist/ directory (ready for deployment)

# Analyze bundle size
npm run build --analyze

# Preview production build locally
npm run preview
```

### 3. Build Output

Expected output structure:
```
dist/
├── index.html (entry point)
├── manifest.json (PWA manifest)
├── service-worker.js (offline support)
├── assets/
│   ├── chunk-*.js (code-split chunks)
│   ├── styles-*.css (minified CSS)
│   └── vendor-*.js (dependencies)
└── offline.html (fallback)
```

---

## Deployment to Firebase Hosting

### 1. Initial Setup

```bash
# Initialize Firebase
firebase init hosting

# Select project: echoloop-prod
# Public directory: dist
# Configure rewrites: Yes (for SPA)
# Set up GitHub Actions: Optional
```

### 2. Deploy to Production

```bash
# Build first
npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting --project echoloop-prod

# Deploy everything (Hosting + Firestore Rules + Functions)
firebase deploy --project echoloop-prod
```

### 3. Deploy to Staging

```bash
# Deploy to different site
firebase deploy --only hosting:staging --project echoloop-prod
```

### 4. Rollback Deployment

```bash
# List deployments
firebase hosting:channels:list --project echoloop-prod

# Rollback to previous version
firebase hosting:rollback --project echoloop-prod
```

---

## Firestore Setup

### 1. Security Rules

```bash
# Deploy Firestore rules
firebase deploy --only firestore:rules --project echoloop-prod
```

### 2. Create Indexes

```bash
# For queries with multiple filters
firebase firestore:indexes
```

### 3. Backup & Restore

```bash
# Create backup
gcloud firestore export gs://echoloop-prod-backups/2026-04-29

# Restore from backup
gcloud firestore import gs://echoloop-prod-backups/2026-04-29
```

---

## Service Worker & PWA

### 1. Service Worker Deployment

The service worker is automatically included in dist/service-worker.js

**Key settings in firebase.json:**
```json
{
  "headers": [
    {
      "source": "/service-worker.js",
      "headers": [{"key": "Cache-Control", "value": "no-cache"}]
    }
  ]
}
```

### 2. Test PWA

1. Open app in Chrome DevTools → Application
2. Check Service Worker registered
3. Test offline mode in DevTools → Network
4. Verify cache behavior

### 3. Install Prompt

Users see "Install" prompt automatically after:
- Visiting site
- Service worker activated
- HTTPS connection established
- Manifest.json valid

---

## Performance Optimization

### 1. Lighthouse Audit

```bash
# Run local audit
npm run build
npm run preview
# Open in Chrome DevTools → Lighthouse → Generate report
```

**Target scores:**
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 90

### 2. Bundle Analysis

```bash
npm run build --analyze
# Check chunk sizes
# Identify large dependencies
# Consider code splitting
```

### 3. Optimize Assets

```bash
# Compress images
npm run optimize:images

# Minify assets (done automatically by Vite)

# Enable gzip compression in firebase.json
```

---

## Database Migration

### 1. Prepare Data

```bash
# Export current data
firebase firestore:export ./data-export --project echoloop-staging

# Transform if needed
node scripts/transformData.js ./data-export

# Validate data
node scripts/validateData.js ./data-export
```

### 2. Seed Production Database

```bash
# Option 1: Use seed script
node scripts/seedData.js --project echoloop-prod

# Option 2: Import from backup
gcloud firestore import gs://echoloop-prod-backups/initial-seed
```

### 3. Verify Data

```javascript
// Verify in Cloud Console
// - Check block count (should be > 0)
// - Check house count
// - Check report count
```

---

## Monitoring & Analytics

### 1. Firebase Console Monitoring

- Firestore usage (reads/writes)
- Storage usage
- Hosting statistics
- Real-time database metrics

### 2. Sentry Error Tracking

```javascript
// Initialize in production
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: process.env.VITE_SENTRY_DSN,
  environment: 'production',
  tracesSampleRate: 0.1,
});
```

### 3. Analytics Dashboard

- Track key metrics: DAU, MAU, reports submitted
- Monitor crash rates
- Track performance metrics
- Analyze user flows

---

## Security Checklist

- [ ] HTTPS enabled (Firebase auto)
- [ ] CSP headers configured
- [ ] XSS prevention (input sanitization)
- [ ] CSRF tokens implemented
- [ ] Rate limiting enabled
- [ ] Authentication secured
- [ ] API keys restricted
- [ ] Secrets in environment variables (not in code)
- [ ] Security headers configured
- [ ] Firestore rules audited

---

## Post-Deployment

### 1. Smoke Testing

```javascript
// Test critical flows
- User registration
- Report submission
- Dashboard loading
- Export functionality
- Offline sync
- Voice input
```

### 2. Monitor First 24 Hours

- Watch error rates
- Monitor performance
- Check user feedback
- Monitor server logs
- Be ready to rollback if issues

### 3. Announce Launch

- Twitter/social media
- Email to early users
- In-app notification
- Blog post
- Community forums

---

## Scaling Considerations

### 1. Database Scaling

- Partition Firestore data by region
- Use sharded counters for high-traffic fields
- Enable auto-scaling

### 2. CDN & Caching

- All assets cached at CDN edge
- Service worker provides offline fallback
- Cache busting via hash filenames (automatic with Vite)

### 3. Load Testing

```bash
# Simulate load with Firebase load testing
npm run test:load

# Monitor response times
# Check error rates
# Verify auto-scaling
```

---

## Troubleshooting Deployments

### Service Worker Not Updating

```bash
# Clear Firebase cache
firebase hosting:disable --project echoloop-prod
firebase hosting:enable --project echoloop-prod

# Re-deploy
firebase deploy --project echoloop-prod
```

### Firestore Rules Conflicts

```bash
# Validate rules
firebase firestore:rules:validate

# Test rules
firebase firestore:rules:test
```

### Build Failures

```bash
# Clear cache
rm -rf node_modules package-lock.json dist

# Rebuild
npm install
npm run build
```

---

## Continuous Deployment (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Firebase

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          projectId: echoloop-prod
```

---

## Disaster Recovery

### 1. Database Backup

```bash
# Automated backups enabled in Firebase Console
# Backup location: gs://echoloop-prod-backups/

# Manual backup
gcloud firestore export gs://echoloop-prod-backups/manual-$(date +%Y%m%d)
```

### 2. Rollback Procedure

1. Identify issue via error monitoring
2. Revert to previous version: `firebase hosting:rollback`
3. Deploy fix when ready
4. Monitor error rates post-rollback

### 3. Data Recovery

```bash
# Restore database from backup
gcloud firestore import gs://echoloop-prod-backups/2026-04-28

# Verify data integrity
npm run test:data-integrity
```

---

## Post-Launch Maintenance

### Daily
- Monitor error rates
- Check user feedback
- Verify services online

### Weekly
- Review analytics
- Check performance metrics
- Update security patches

### Monthly
- Full backup verification
- Security audit
- Performance review
- Capacity planning

---

## Support & Escalation

**Critical Issues:**
- Database down: Restore from backup
- Service worker broken: Rollback deployment
- Security breach: Isolate, assess, communicate

**Contact:**
- Firebase Support: https://firebase.google.com/support
- Project Team: dev@echoloop.app
- Community: [Discord/Slack]

---

*Last Updated: April 29, 2026*
