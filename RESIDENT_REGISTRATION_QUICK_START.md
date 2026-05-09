# Resident Registration Screen - Quick Setup Guide

## ⚡ 5-Minute Setup

### Step 1: Get Firebase Configuration

1. Go to [firebase.google.com](https://firebase.google.com)
2. Create a new project or select existing project
3. Go to **Project Settings** (gear icon)
4. Copy your Web SDK configuration
5. It will look like:

```javascript
{
  apiKey: "AIzaSyD1234567890abcdefghijklmnop",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456"
}
```

### Step 2: Update JavaScript File

Edit `resident-registration.js` and replace:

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

With your actual config values.

### Step 3: Create Firestore Collection

1. In Firebase Console → Firestore Database
2. Click **Start Collection**
3. Collection ID: `residents`
4. Click **Auto ID** to create first document with empty data
5. Delete that document (it's just for collection initialization)
6. Done! The collection is ready.

### Step 4: Set Security Rules

In Firebase Console → Firestore Database → Rules tab, replace all rules with:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all reads and writes (development only!)
    match /residents/{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **WARNING**: This rule allows anyone to access your data. For production, add authentication:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /residents/{residentId} {
      // Only authenticated community leaders can read/write
      allow read, write: if request.auth != null;
    }
  }
}
```

### Step 5: Run Locally

Option A - Python:
```bash
cd path/to/files
python -m http.server 8000
# Visit http://localhost:8000/resident-registration.html
```

Option B - Node.js:
```bash
cd path/to/files
npx http-server
# Visit http://localhost:8000/resident-registration.html
```

Option C - VS Code:
- Install "Live Server" extension
- Right-click `resident-registration.html`
- Select "Open with Live Server"

### Step 6: Test It!

1. Enter a resident name: "John Doe"
2. Select country code: +91
3. Enter 10-digit number: 9876543210
4. Select sector: Sector A
5. Click "Register Resident"
6. Should see green success banner
7. Resident appears in list below
8. Stats update: Total=1, Active=1

---

## 🚀 Deploy to Firebase Hosting

### Prerequisites
- Node.js 14+
- Firebase CLI

### Deploy in 3 Steps

```bash
# 1. Install Firebase CLI globally
npm install -g firebase-tools

# 2. Login to Firebase
firebase login

# 3. Deploy your files
firebase deploy --only hosting
```

Your app will be live at: `https://YOUR_PROJECT_ID.web.app`

---

## 📱 File Structure

```
resident-registration/
├── resident-registration.html    (UI structure)
├── resident-registration.css     (Styling - 12KB)
├── resident-registration.js      (Logic - 8KB)
└── RESIDENT_REGISTRATION_README.md
```

That's it! Only 3 files needed.

---

## ✅ Verification Checklist

- [ ] Firebase project created
- [ ] Firestore database enabled
- [ ] Security rules updated
- [ ] HTML file has your Firebase config
- [ ] Files hosted/running locally
- [ ] Can access the page in browser
- [ ] Can submit a test resident
- [ ] Resident appears in list
- [ ] Stats update correctly
- [ ] Check Firestore Console - data saved? ✓

---

## 🔍 Debugging Tips

### "Firestore offline (falling back to a simple in-memory)"
- This warning is normal - offline persistence is attempting to activate
- Data will still work, just without offline caching

### "Missing or insufficient permissions"
- Your Firestore rules are too restrictive
- Use the development rules above temporarily
- Check Firebase Console for exact error

### No residents showing in list
- Check Firestore Console to see if documents exist
- Verify `residents` collection exists (case-sensitive)
- Check browser Console for JavaScript errors
- Make sure data was actually written to database

### Form not submitting
- Open browser DevTools Console (F12)
- Look for red error messages
- Check that Firebase config is correct
- Verify internet connection is active

---

## 📞 Community Leader ID

In the current code, community leader is hardcoded:
```javascript
registered_by: 'community_leader_1'
```

To use actual authentication:

```javascript
// Add to your Firebase setup:
firebase.auth().onAuthStateChanged((user) => {
  if (user) {
    state.currentCommunityLeaderId = user.uid;
  }
});
```

---

## 🌐 Mobile Access

Access your local app on mobile:

1. Find your computer's local IP:
   - Mac/Linux: `ifconfig` → look for inet
   - Windows: `ipconfig` → look for IPv4 Address
   - Example: `192.168.1.100`

2. On mobile, visit: `http://192.168.1.100:8000/resident-registration.html`

3. Test on 3G/LTE to verify performance

---

## 💾 Backup Data

Export residents data from Firestore:

1. Firebase Console → Firestore Database
2. Click three dots next to collection name
3. Select "Export collection"
4. Save JSON file to your computer

To restore: Click three dots → "Import collection"

---

## 🎓 Learning Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Guide](https://firebase.google.com/docs/firestore)
- [Firebase Security Rules](https://firebase.google.com/docs/firestore/security/start)
- [Web App Setup](https://firebase.google.com/docs/web/setup)

---

## ❓ FAQ

**Q: Can I use this offline?**
A: Yes! Firestore offline persistence is enabled. Data cached locally will display even without internet.

**Q: Is my phone data safe?**
A: Phone numbers are stored in Firestore with your rules. For production, add authentication and enable data encryption.

**Q: Can I customize colors?**
A: Yes! Edit the CSS file. All colors are clearly commented.

**Q: How many residents can I register?**
A: Firestore supports unlimited documents. Your app will scale automatically.

**Q: Can I add more fields?**
A: Yes! Update HTML form, add field to JavaScript validation, add to Firestore document structure.

**Q: Does it work on iPhone?**
A: Yes! It's fully responsive and tested on iOS 14+.

**Q: Can I integrate with my IVR system?**
A: Yes! The `phone` and `language_code` fields are designed for this. Your IVR can query Firestore for resident details.

---

## 🎯 Next Steps

1. ✅ Set up Firebase project
2. ✅ Run locally and test
3. ✅ Register a few test residents
4. ✅ Deploy to Firebase Hosting
5. ⏭️ Integrate with your IVR system
6. ⏭️ Add authentication for security
7. ⏭️ Create admin dashboard
8. ⏭️ Set up SMS notifications

---

## 📧 Need Help?

Check these resources:
1. RESIDENT_REGISTRATION_README.md (Full documentation)
2. Browser Console (F12) for error messages
3. Firebase Console for data issues
4. Firestore Rules documentation

---

**Ready to go!** 🚀

Start with Step 1 above and you'll be up and running in 5 minutes.
