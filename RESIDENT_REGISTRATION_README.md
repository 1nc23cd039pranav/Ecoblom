# EchoLoop - Resident Registration Screen

A modern, mobile-first PWA for community leaders to register residents who can then call a toll-free IVR number to submit voice-based waste reports.

## 🎯 Features

### Registration Form
- **Full Name** - Required text input
- **Mobile Number** - Country code selector + 10-digit number input
  - Supports: India (+91), Bangladesh (+880), Pakistan (+92), Sri Lanka (+94)
  - Automatic validation for exactly 10 digits
  - Inline error display for invalid numbers
- **Sector** - Dropdown selection (Sector A, B, C, D)
- **Preferred Language** - Dropdown with 5 language options
  - Used by IVR to greet residents in their preferred language

### Real-Time Statistics
- **Total Registered** - Total count of all registered residents
- **Active** - Count of residents with active status
- **Sectors** - Count of unique sectors represented
- Updates automatically when a new resident is added

### Registered Residents List
- Live-updating list from Firestore
- Search/filter by resident name or sector (real-time)
- Each resident shows:
  - Auto-generated avatar with initials
  - Name (bold)
  - Phone number and language (muted)
  - Sector badge (purple)
  - Active/Inactive status badge (green/gray)
- Sorted by registration date (newest first)
- Empty state message when no residents exist

### Success Feedback
- Green success banner appears after successful registration
- Shows: Name · Phone Number · Sector · Call-to-action message
- Auto-dismisses after 4 seconds
- Can be manually closed with the × button

### Offline Support
- Firestore offline persistence enabled
- Cached data displays even without internet connection
- "You are offline" banner appears when disconnected
- Banner disappears automatically when connection restored
- Form submissions queued and synced when online

### Data Validation
- **Duplicate Phone Check** - Prevents registering the same phone number twice
- **Required Fields** - Name, phone, and sector are mandatory
- **Phone Format** - Validates 10-digit number format
- **Error Messages** - Inline error display for validation failures

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)

2. Enable Firestore Database:
   - Go to Firestore Database section
   - Create database in production mode
   - Set security rules (see Firestore Rules section below)

3. Get your Firebase config:
   - Go to Project Settings
   - Copy the config object
   - Replace the placeholder in `resident-registration.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

4. Create Firestore index for queries:
   - Collection: `residents`
   - Fields: `registered_at` (Descending)
   - Query: `db.collection('residents').orderBy('registered_at', 'desc')`

### Firestore Rules

Paste these security rules in Firestore Rules tab:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Community leaders can read and write residents
    match /residents/{residentId} {
      allow read, write: if request.auth != null && request.auth.token.role == 'community_leader';
    }
    
    // Or, if using simple security (development only):
    match /residents/{document=**} {
      allow read, write: if true;
    }
  }
}
```

## 📱 Installation & Usage

### Local Development

1. **Download Files**
   - `resident-registration.html`
   - `resident-registration.css`
   - `resident-registration.js`

2. **Update Firebase Config**
   - Edit `resident-registration.js`
   - Replace placeholder values with your Firebase credentials

3. **Serve Locally**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

4. **Open in Browser**
   - Visit `http://localhost:8000/resident-registration.html`

### Deployment to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize your project
firebase init hosting

# Deploy
firebase deploy --only hosting

# Your app will be live at: https://your-project.web.app
```

## 📊 Firestore Document Structure

Each resident document contains:

```javascript
{
  name: "Ramesh Kumar",                    // Full name
  phone: "+91 98765 43210",                // Formatted phone with spaces
  phone_raw: "9876543210",                 // Raw 10-digit number for queries
  country_code: "+91",                     // Country code for dialing
  sector: "Sector A",                      // Sector assignment
  language: "Hindi",                       // Full language name
  language_code: "hi",                     // Language code for IVR
  active: true,                            // Registration status
  points: 0,                               // Earned points/credits
  total_reports: 0,                        // Number of reports submitted
  streak_days: 0,                          // Consecutive days active
  last_report_date: null,                  // Last report timestamp
  registered_at: 2026-04-29T10:30:00Z,    // Registration timestamp (Firestore SERVER_TIMESTAMP)
  registered_by: "community_leader_id"     // ID of registering leader
}
```

## 🎨 Design System

### Colors
- **Primary**: #085041 (Deep teal for active elements)
- **Success**: #E1F5EE background / #085041 text (Green badges and banners)
- **Sector Badge**: #EEEDFE background / #3C3489 text (Purple)
- **Inactive**: Gray background and text
- **Background**: #f5f5f5 (Light gray page background)
- **Borders**: #e0e0e0 (Light borders)
- **Text**: #333 (Dark gray for primary text), #999 (Light gray for secondary)
- **Error**: #d32f2f (Red for validation errors)

### Typography
- **Font**: System sans-serif (-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, etc.)
- **Headings**: 24px (app title), 18px (section titles), 14px (form labels)
- **Body**: 14px regular, 12px small text
- **Bold**: 600-700 weight for emphasis

### Spacing
- **Padding**: 16px (cards), 12px (rows), 8px (form groups)
- **Gap**: 12-16px between sections
- **Border Radius**: 8px (cards), 6px (form inputs), 20px (badges)

### Responsive Breakpoints
- **Mobile**: <480px (single column, stacked forms)
- **Tablet**: 480px-768px (adjusted spacing)
- **Desktop**: >768px (3-column stats, full width)

## ⌨️ Keyboard Navigation

All form elements are keyboard accessible:
- `Tab` - Navigate between fields
- `Enter` - Submit form from any field
- `Shift+Tab` - Navigate backwards
- `Escape` - Close any modals (if added)

Focus indicators are visible on all interactive elements per WCAG AAA standards.

## 🌐 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+
- **Mobile Chrome** (Android 9+)
- **Mobile Safari** (iOS 14+)

Service Worker support required for offline functionality.

## 🔒 Security & Privacy

- **No Authentication Required** - Currently configured for development
  - In production: Implement user authentication before deploying
  - Use Firebase Auth with phone verification or Google Sign-In
  - Add `registered_by` field tracking

- **Data Validation**
  - All inputs validated on client and should be validated on server
  - Phone numbers stored in both formatted and raw versions
  - Input sanitization prevents XSS attacks

- **Firestore Security**
  - Enable authentication in Firestore rules
  - Restrict document creation to authenticated community leaders
  - Add rate limiting in Firebase Cloud Functions

- **GDPR Compliance**
  - Phone numbers should be encrypted at rest (Firebase feature)
  - Implement data deletion endpoint for GDPR requests
  - Add privacy policy and consent forms

## 🚀 Performance

### Optimizations
- Lightweight vanilla JavaScript (no framework dependencies)
- CSS Grid for efficient layout
- Debounced search (300ms) to reduce filter calculations
- Firestore `.limit(1)` for duplicate phone checks
- Offline persistence with Firestore
- Real-time listeners only for active page

### Load Times (Target)
- Initial page load: <2s on 3G
- Form submission: <1s
- Duplicate check: <500ms
- Search filter: <100ms

### Bundle Size
- HTML: ~5KB
- CSS: ~12KB
- JavaScript: ~8KB
- Total (uncompressed): ~25KB
- Firebase SDK: ~40KB (loaded from CDN)

## 🐛 Troubleshooting

### "Firebase is not defined"
- Ensure Firebase scripts are loaded in order
- Check script tags in HTML are present and accessible
- Clear browser cache and reload

### Residents not appearing in list
- Check Firestore is initialized correctly
- Verify Firestore security rules allow reads
- Check browser DevTools > Network tab for failed requests
- Verify collection name is exactly `residents` (case-sensitive)

### Duplicate check not working
- Ensure `phone_raw` field is present in documents
- Check Firestore index exists for `phone_raw` equality queries
- Verify Firestore security rules allow queries

### Offline mode not caching data
- Ensure `db.enablePersistence()` completes without error
- Check browser settings allow IndexedDB
- Test in private/incognito mode (may not support persistence)

### Phone input not accepting numbers
- Check if JavaScript is disabled in browser
- Verify `resident-registration.js` is loading
- Try clearing browser cache

### Form submission fails silently
- Check browser DevTools > Console for error messages
- Verify Firebase config is correct
- Check network connection
- Ensure Firestore rules allow document creation

## 📝 Customization

### Add More Countries
Edit the country code dropdown in `resident-registration.html`:
```html
<option value="+1">🇺🇸 +1 (USA)</option>
<option value="+44">🇬🇧 +44 (UK)</option>
```

### Add More Sectors
Edit sector dropdown:
```html
<option value="Sector E">Sector E</option>
<option value="Sector F">Sector F</option>
```

### Add More Languages
Edit language dropdown and language map in JavaScript:
```html
<option value="gu">ગુજરાતી (Gujarati)</option>
```

Update in JavaScript:
```javascript
const languageMap = {
  'gu': 'Gujarati',
  // ...
};
```

### Change Colors
Edit CSS variables in `resident-registration.css`:
```css
/* Change primary color */
#085041 → your-color
```

### Customize Avatar Colors
Add more avatar color classes in CSS and update `state.avatarColors` array in JavaScript.

## 📚 API Reference

### JavaScript Functions

**`loadResidentsFromFirestore()`**
- Sets up real-time Firestore listener
- Automatically updates resident list when data changes
- Handles offline persistence

**`handleFormSubmit(event)`**
- Validates form inputs
- Checks for duplicate phone numbers
- Adds resident to Firestore
- Shows success/error feedback

**`updateStats()`**
- Recalculates stats from `state.allResidents`
- Updates DOM elements with new counts

**`handleSearch()`**
- Filters residents by search term
- Matches against name and sector fields
- Re-renders list with filtered results

**`getInitials(name)`**
- Extracts initials from resident name
- Returns 2-letter code for avatar display

**`checkDuplicatePhone(phoneRaw)`**
- Queries Firestore for existing phone
- Returns true if duplicate found
- Returns false if phone is unique

## 🤝 Contributing

To enhance this screen:

1. Add authentication and authorization
2. Implement Firebase Cloud Functions for server-side validation
3. Add export functionality (CSV/PDF)
4. Add bulk import from CSV
5. Add edit/delete resident functionality
6. Add resident activity dashboard
7. Add SMS notifications after registration
8. Add IVR call logging integration

## 📄 License

This project is part of EchoLoop - Ecological Accountability Platform.

## 🆘 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review browser console for error messages
3. Check Firestore Console for data issues
4. Verify Firebase configuration
5. Test in Chrome DevTools offline mode

---

**Version**: 1.0.0  
**Last Updated**: April 29, 2026  
**Author**: EchoLoop Development Team
