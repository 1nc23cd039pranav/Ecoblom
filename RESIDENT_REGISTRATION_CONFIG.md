<!-- Resident Registration - Sample Configuration & Data -->

# Firebase Configuration Examples & Sample Data

## 🔧 Complete Firebase Config

Replace the config in `resident-registration.js` with your actual values:

```javascript
// Development Environment Example
const firebaseConfig = {
  apiKey: "AIzaSyD1234567890abcdefghijklmnopqrst",
  authDomain: "echoloop-dev.firebaseapp.com",
  projectId: "echoloop-dev",
  storageBucket: "echoloop-dev.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcd"
};

// Production Environment Example (different project)
const firebaseConfig = {
  apiKey: "AIzaSyA9876543210zyxwvutsrqpomn123456",
  authDomain: "echoloop-prod.firebaseapp.com",
  projectId: "echoloop-prod",
  storageBucket: "echoloop-prod.appspot.com",
  messagingSenderId: "987654321098",
  appId: "1:987654321098:web:9876543210abcdefabcd"
};
```

**How to find these values:**
1. Firebase Console → Project Settings (gear icon)
2. Scroll to "Your Apps" section
3. Find your Web App registration
4. Copy the entire config object

---

## 📊 Firestore Collection: `residents`

### Sample Documents

#### Document 1: Ramesh Kumar
```json
{
  "name": "Ramesh Kumar",
  "phone": "+91 98765 43210",
  "phone_raw": "9876543210",
  "country_code": "+91",
  "sector": "Sector A",
  "language": "Hindi",
  "language_code": "hi",
  "active": true,
  "points": 0,
  "total_reports": 0,
  "streak_days": 0,
  "last_report_date": null,
  "registered_at": "2026-04-29T10:30:00.000Z",
  "registered_by": "community_leader_1"
}
```

#### Document 2: Priya Sharma
```json
{
  "name": "Priya Sharma",
  "phone": "+91 98765 43211",
  "phone_raw": "9876543211",
  "country_code": "+91",
  "sector": "Sector B",
  "language": "English",
  "language_code": "en",
  "active": true,
  "points": 150,
  "total_reports": 12,
  "streak_days": 5,
  "last_report_date": "2026-04-28T14:22:00.000Z",
  "registered_at": "2026-04-15T09:15:00.000Z",
  "registered_by": "community_leader_1"
}
```

#### Document 3: Vikram Singh
```json
{
  "name": "Vikram Singh",
  "phone": "+91 98765 43212",
  "phone_raw": "9876543212",
  "country_code": "+91",
  "sector": "Sector C",
  "language": "Bengali",
  "language_code": "bn",
  "active": false,
  "points": 45,
  "total_reports": 3,
  "streak_days": 0,
  "last_report_date": "2026-04-10T08:45:00.000Z",
  "registered_at": "2026-03-20T11:00:00.000Z",
  "registered_by": "community_leader_1"
}
```

---

## 🗂️ Firestore Collection Structure

```
Firestore Database
└── residents (collection)
    ├── doc_id_1 (document)
    │   ├── name (string)
    │   ├── phone (string)
    │   ├── phone_raw (string)
    │   ├── country_code (string)
    │   ├── sector (string)
    │   ├── language (string)
    │   ├── language_code (string)
    │   ├── active (boolean)
    │   ├── points (number)
    │   ├── total_reports (number)
    │   ├── streak_days (number)
    │   ├── last_report_date (timestamp or null)
    │   ├── registered_at (timestamp)
    │   └── registered_by (string)
    ├── doc_id_2
    ├── doc_id_3
    └── ...
```

---

## 🔍 Firestore Indexes Required

For optimal query performance, create this index in Firestore:

**Index 1: By Registration Date (required for sorting)**
- Collection: `residents`
- Fields: `registered_at` (Descending)
- Used by: Loading resident list

**Index 2: By Phone (required for duplicate checking)**
- Collection: `residents`
- Fields: `phone_raw` (Ascending)
- Used by: Duplicate phone validation

To create manually:
1. Firestore Database → Indexes tab
2. Click "Create Index"
3. Collection: `residents`
4. Add field: `registered_at` → Descending
5. Add field: `phone_raw` → Ascending (if needed)
6. Create index

Or use the Firebase CLI:
```bash
firebase firestore:indexes
```

---

## 🔐 Firestore Security Rules

### Development (Open Access)
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /residents/{document=**} {
      allow read, write: if true;
    }
  }
}
```

### Production (Authenticated Users)
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /residents/{residentId} {
      // Allow read/write only if user is authenticated
      allow read, write: if request.auth != null;
    }
  }
}
```

### Production (Community Leaders Only)
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /residents/{residentId} {
      // Only community leaders (custom role)
      allow read, write: if 
        request.auth != null && 
        request.auth.token.role == 'community_leader';
    }
  }
}
```

### Production (Advanced - Read-Only for Residents)
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /residents/{residentId} {
      // Community leaders: full access
      allow read, write: if 
        request.auth != null && 
        request.auth.token.role == 'community_leader';
      
      // Residents: can only read their own data
      allow read: if 
        request.auth.uid == resource.data.resident_uid;
    }
  }
}
```

---

## 📱 Country Codes & Phone Number Rules

### Supported Country Codes

| Country | Code | Digits | Format Example |
|---------|------|--------|-----------------|
| India | +91 | 10 | 98765 43210 |
| Bangladesh | +880 | 10 | 98765 43210 |
| Pakistan | +92 | 10 | 98765 43210 |
| Sri Lanka | +94 | 10 | 98765 43210 |

To add more countries, edit `resident-registration.html`:

```html
<option value="+1">🇺🇸 +1 (USA/Canada)</option>
<option value="+44">🇬🇧 +44 (UK)</option>
<option value="+86">🇨🇳 +86 (China)</option>
<option value="+81">🇯🇵 +81 (Japan)</option>
```

And in `resident-registration.js`, the validation automatically accepts 10 digits. Adjust maxlength if needed:

```html
<!-- For different digit lengths -->
<input 
  type="text" 
  id="phoneNumber" 
  maxlength="15"  <!-- Change this -->
  pattern="[0-9]{10,15}"  <!-- Change this -->
/>
```

---

## 🌐 Supported Languages

| Code | Language | Usage |
|------|----------|-------|
| hi | हिंदी (Hindi) | North India, primary language |
| en | English | Secondary language |
| bn | বাংলা (Bengali) | Bangladesh, East India |
| ta | தமிழ் (Tamil) | South India |
| kn | ಕನ್ನಡ (Kannada) | South India |

To add more languages, edit `resident-registration.html`:

```html
<option value="gu">ગુજરાતી (Gujarati)</option>
<option value="mr">मराठी (Marathi)</option>
<option value="te">తెలుగు (Telugu)</option>
<option value="ml">മലയാളം (Malayalam)</option>
```

And in `resident-registration.js`, update the language map:

```javascript
const languageMap = {
  'hi': 'Hindi',
  'en': 'English',
  'bn': 'Bengali',
  'ta': 'Tamil',
  'kn': 'Kannada',
  'gu': 'Gujarati',
  'mr': 'Marathi',
  'te': 'Telugu',
  'ml': 'Malayalam'
};
```

---

## 🏘️ Sectors

Current sectors in dropdown:
- Sector A
- Sector B
- Sector C
- Sector D

To customize, edit `resident-registration.html`:

```html
<select id="sector" class="form-select" required>
  <option value="">Select a sector</option>
  <option value="North Wing">North Wing</option>
  <option value="South Wing">South Wing</option>
  <option value="East Wing">East Wing</option>
  <option value="West Wing">West Wing</option>
</select>
```

---

## 📝 Field Specifications

### name (String)
- **Required**: Yes
- **Min Length**: 2 characters
- **Max Length**: 100 characters
- **Format**: "First Name Last Name"
- **Example**: "Ramesh Kumar"

### phone_raw (String)
- **Required**: Yes
- **Length**: Exactly 10 digits (for +91, +880, +92, +94)
- **Format**: Numbers only, no formatting
- **Example**: "9876543210"
- **Index**: YES (for duplicate checking)

### phone (String)
- **Required**: Yes
- **Format**: "{country_code} {first_5} {last_5}"
- **Example**: "+91 98765 43210"
- **Display**: Used in UI and reports

### country_code (String)
- **Required**: Yes
- **Format**: "+XX"
- **Example**: "+91"
- **Values**: ["+91", "+880", "+92", "+94"]

### sector (String)
- **Required**: Yes
- **Format**: "Sector {Letter}"
- **Example**: "Sector A"
- **Values**: ["Sector A", "Sector B", "Sector C", "Sector D"]

### language (String)
- **Required**: No (defaults to "Hindi")
- **Format**: Full language name
- **Example**: "Hindi"
- **Values**: ["Hindi", "English", "Bengali", "Tamil", "Kannada"]

### language_code (String)
- **Required**: No (defaults to "hi")
- **Format**: ISO 639-1 language code
- **Example**: "hi"
- **Values**: ["hi", "en", "bn", "ta", "kn"]
- **Note**: Used for IVR audio selection

### active (Boolean)
- **Required**: No (defaults to true)
- **Value**: true (resident can submit reports) or false (inactive)
- **Display**: "Active" (green) or "Inactive" (gray)

### points (Number)
- **Required**: No (defaults to 0)
- **Format**: Non-negative integer
- **Units**: Points/Credits earned from reports
- **Example**: 150

### total_reports (Number)
- **Required**: No (defaults to 0)
- **Format**: Non-negative integer
- **Units**: Count of submitted reports
- **Example**: 12

### streak_days (Number)
- **Required**: No (defaults to 0)
- **Format**: Non-negative integer
- **Units**: Consecutive days with reports
- **Example**: 5

### last_report_date (Timestamp or null)
- **Required**: No (defaults to null)
- **Format**: Firestore timestamp or null
- **Example**: "2026-04-28T14:22:00.000Z"
- **Note**: Used to calculate streaks

### registered_at (Timestamp)
- **Required**: Yes
- **Format**: Firestore SERVER_TIMESTAMP (automatic)
- **Example**: "2026-04-29T10:30:00.000Z"
- **Index**: YES (for sorting)
- **Note**: Set automatically by Firestore

### registered_by (String)
- **Required**: No (defaults to "community_leader_1")
- **Format**: Community leader ID
- **Example**: "community_leader_1" or Firebase UID
- **Note**: Links resident to registering leader

---

## 🔄 Data Sync Workflow

### On Form Submit:
```
1. User fills form
2. Click "Register Resident"
3. Validate all fields
4. Check for duplicate phone_raw in Firestore
5. If duplicate found:
   - Show error: "This number is already registered"
   - Form stays open
   - Return to step 1
6. If unique:
   - Add document to "residents" collection
   - Firestore auto-generates unique ID
   - Server timestamp auto-set
7. On success:
   - Show green banner with confirmation
   - Clear form fields
   - Refresh resident list (via listener)
   - Update stats
   - Auto-hide banner after 4 seconds
```

### On Page Load:
```
1. JavaScript initializes
2. Firestore offline persistence enabled
3. Real-time listener attached to "residents" collection
4. Fetch all documents, sort by registered_at (descending)
5. Update stats (total, active, sectors)
6. Render resident list in UI
7. If offline: show cached data with banner
8. If online: show live data
```

### On Search:
```
1. User types in search box
2. Debounce 300ms (reduce filter calculations)
3. Filter state.allResidents by name or sector
4. Re-render resident list with filtered results
5. Stats remain unchanged (reflect all data)
```

---

## 🧪 Test Data

Use this data to test your setup:

```json
[
  {
    "name": "Ramesh Kumar",
    "phone": "+91 98765 43210",
    "phone_raw": "9876543210",
    "country_code": "+91",
    "sector": "Sector A",
    "language": "Hindi",
    "language_code": "hi",
    "active": true,
    "points": 0,
    "total_reports": 0,
    "streak_days": 0,
    "last_report_date": null,
    "registered_at": "2026-04-29T10:30:00.000Z",
    "registered_by": "community_leader_1"
  },
  {
    "name": "Priya Sharma",
    "phone": "+91 98765 43211",
    "phone_raw": "9876543211",
    "country_code": "+91",
    "sector": "Sector B",
    "language": "English",
    "language_code": "en",
    "active": true,
    "points": 150,
    "total_reports": 12,
    "streak_days": 5,
    "last_report_date": "2026-04-28T14:22:00.000Z",
    "registered_at": "2026-04-15T09:15:00.000Z",
    "registered_by": "community_leader_1"
  },
  {
    "name": "Vikram Singh",
    "phone": "+91 98765 43212",
    "phone_raw": "9876543212",
    "country_code": "+91",
    "sector": "Sector C",
    "language": "Bengali",
    "language_code": "bn",
    "active": false,
    "points": 45,
    "total_reports": 3,
    "streak_days": 0,
    "last_report_date": "2026-04-10T08:45:00.000Z",
    "registered_at": "2026-03-20T11:00:00.000Z",
    "registered_by": "community_leader_1"
  }
]
```

To import test data:
1. Firebase Console → Firestore Database
2. Right-click "residents" collection
3. Select "Import collection"
4. Upload JSON file

---

## 📊 Analytics Queries

### Get Total Residents
```javascript
db.collection('residents').get().then(snapshot => {
  console.log('Total residents:', snapshot.size);
});
```

### Get Active Residents
```javascript
db.collection('residents')
  .where('active', '==', true)
  .get()
  .then(snapshot => {
    console.log('Active residents:', snapshot.size);
  });
```

### Get Residents by Sector
```javascript
db.collection('residents')
  .where('sector', '==', 'Sector A')
  .get()
  .then(snapshot => {
    console.log('Sector A residents:', snapshot.size);
  });
```

### Get Residents by Language
```javascript
db.collection('residents')
  .where('language_code', '==', 'hi')
  .get()
  .then(snapshot => {
    console.log('Hindi speakers:', snapshot.size);
  });
```

### Get Top Performers (by points)
```javascript
db.collection('residents')
  .orderBy('points', 'desc')
  .limit(10)
  .get()
  .then(snapshot => {
    snapshot.forEach(doc => {
      console.log(doc.data().name, '-', doc.data().points, 'points');
    });
  });
```

---

**Configuration Reference v1.0 - Last Updated: April 29, 2026**
