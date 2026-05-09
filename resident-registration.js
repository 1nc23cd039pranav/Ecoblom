// ============================================
// FIREBASE CONFIGURATION
// ============================================

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Enable offline persistence
db.enablePersistence().catch((err) => {
  if (err.code === 'failed-precondition') {
    console.warn('Firestore offline persistence failed: Multiple tabs open');
  } else if (err.code === 'unimplemented') {
    console.warn('Firestore offline persistence not supported');
  } else {
    console.error('Firestore persistence error:', err);
  }
});

// ============================================
// GLOBAL STATE
// ============================================

const state = {
  allResidents: [],
  filteredResidents: [],
  currentCommunityLeaderId: 'community_leader_1', // In production, get from auth
  avatarColors: ['avatar-1', 'avatar-2', 'avatar-3', 'avatar-4', 'avatar-5']
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('Page loaded, initializing...');
  
  // Setup online/offline listeners
  setupOnlineOfflineListeners();
  
  // Load residents from Firestore
  loadResidentsFromFirestore();
  
  // Setup form submission
  document.getElementById('registrationForm').addEventListener('submit', handleFormSubmit);
  
  // Setup search input
  document.getElementById('searchInput').addEventListener('keyup', debounce(handleSearch, 300));
});

// ============================================
// ONLINE/OFFLINE HANDLING
// ============================================

function setupOnlineOfflineListeners() {
  const offlineBanner = document.getElementById('offlineBanner');
  
  window.addEventListener('online', () => {
    console.log('Back online');
    offlineBanner.style.display = 'none';
  });
  
  window.addEventListener('offline', () => {
    console.log('Gone offline');
    offlineBanner.style.display = 'block';
  });
  
  // Initial check
  if (!navigator.onLine) {
    offlineBanner.style.display = 'block';
  }
}

// ============================================
// FIRESTORE: LOAD RESIDENTS
// ============================================

function loadResidentsFromFirestore() {
  showLoading(true);
  
  try {
    // Real-time listener for residents collection
    db.collection('residents')
      .orderBy('registered_at', 'desc')
      .onSnapshot(
        (snapshot) => {
          console.log('Residents data updated from Firestore');
          state.allResidents = [];
          
          snapshot.forEach((doc) => {
            state.allResidents.push({
              id: doc.id,
              ...doc.data()
            });
          });
          
          // Update all UI elements
          updateStats();
          renderResidentsList(state.allResidents);
          showLoading(false);
        },
        (error) => {
          console.error('Error loading residents:', error);
          showLoading(false);
          showError('Failed to load residents: ' + error.message);
        }
      );
  } catch (error) {
    console.error('Error setting up listener:', error);
    showLoading(false);
  }
}

// ============================================
// FORM SUBMISSION & VALIDATION
// ============================================

async function handleFormSubmit(event) {
  event.preventDefault();
  
  // Clear previous errors
  clearFormErrors();
  
  // Get form values
  const fullName = document.getElementById('fullName').value.trim();
  const countryCode = document.getElementById('countryCode').value;
  const phoneNumber = document.getElementById('phoneNumber').value.trim();
  const sector = document.getElementById('sector').value;
  const language = document.getElementById('language').value || 'hi';
  
  // Validate form
  if (!validateForm(fullName, phoneNumber, sector)) {
    return;
  }
  
  // Show loading state
  const submitBtn = document.getElementById('submitBtn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Registering...';
  
  try {
    // Format phone number
    const phoneRaw = phoneNumber.replace(/\D/g, '');
    const phoneFormatted = `${countryCode} ${phoneNumber.substring(0, 5)} ${phoneNumber.substring(5)}`;
    
    // Check for duplicate phone number
    const isDuplicate = await checkDuplicatePhone(phoneRaw);
    if (isDuplicate) {
      showPhoneError('This number is already registered');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Register Resident';
      return;
    }
    
    // Get language code and name
    const languageMap = {
      'hi': 'Hindi',
      'en': 'English',
      'bn': 'Bengali',
      'ta': 'Tamil',
      'kn': 'Kannada'
    };
    const languageName = languageMap[language] || 'Hindi';
    
    // Create resident document
    const residentData = {
      name: fullName,
      phone: phoneFormatted,
      phone_raw: phoneRaw,
      country_code: countryCode,
      sector: sector,
      language: languageName,
      language_code: language,
      active: true,
      points: 0,
      total_reports: 0,
      streak_days: 0,
      last_report_date: null,
      registered_at: firebase.firestore.FieldValue.serverTimestamp(),
      registered_by: state.currentCommunityLeaderId
    };
    
    // Add to Firestore
    const docRef = await db.collection('residents').add(residentData);
    console.log('Resident registered with ID:', docRef.id);
    
    // Show success message
    showSuccessMessage(fullName, phoneFormatted, sector);
    
    // Reset form
    document.getElementById('registrationForm').reset();
    document.getElementById('sector').value = '';
    document.getElementById('language').value = 'hi';
    
  } catch (error) {
    console.error('Error registering resident:', error);
    showError('Failed to register resident: ' + error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Register Resident';
  }
}

// ============================================
// VALIDATION FUNCTIONS
// ============================================

function validateForm(fullName, phoneNumber, sector) {
  let isValid = true;
  
  // Validate name
  if (!fullName || fullName.length < 2) {
    showError('Full name is required and must be at least 2 characters');
    document.getElementById('fullName').classList.add('error');
    isValid = false;
  } else {
    document.getElementById('fullName').classList.remove('error');
  }
  
  // Validate phone number
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phoneNumber.replace(/\D/g, ''))) {
    showPhoneError('Please enter a valid 10-digit mobile number');
    document.getElementById('phoneNumber').classList.add('error');
    isValid = false;
  } else {
    document.getElementById('phoneNumber').classList.remove('error');
  }
  
  // Validate sector
  if (!sector) {
    showError('Sector is required');
    document.getElementById('sector').classList.add('error');
    isValid = false;
  } else {
    document.getElementById('sector').classList.remove('error');
  }
  
  return isValid;
}

async function checkDuplicatePhone(phoneRaw) {
  try {
    const snapshot = await db.collection('residents')
      .where('phone_raw', '==', phoneRaw)
      .limit(1)
      .get();
    
    return !snapshot.empty;
  } catch (error) {
    console.error('Error checking duplicate phone:', error);
    return false;
  }
}

// ============================================
// ERROR & SUCCESS HANDLING
// ============================================

function clearFormErrors() {
  document.getElementById('fullNameError').textContent = '';
  document.getElementById('phoneError').textContent = '';
  document.getElementById('sectorError').textContent = '';
  document.getElementById('fullName').classList.remove('error');
  document.getElementById('phoneNumber').classList.remove('error');
  document.getElementById('sector').classList.remove('error');
}

function showPhoneError(message) {
  document.getElementById('phoneError').textContent = message;
  document.getElementById('phoneNumber').classList.add('error');
}

function showError(message) {
  console.error(message);
  // Could also show a toast or modal here
}

function showSuccessMessage(name, phone, sector) {
  const successBanner = document.getElementById('successBanner');
  const successContent = document.getElementById('successContent');
  
  successContent.innerHTML = `
    <strong>${name}</strong> registered successfully · 
    ${phone} · ${sector} · 
    Can now call the toll-free number
  `;
  
  successBanner.style.display = 'block';
  
  // Auto-hide after 4 seconds
  setTimeout(() => {
    successBanner.style.display = 'none';
  }, 4000);
}

function closeSuccessBanner() {
  document.getElementById('successBanner').style.display = 'none';
}

// ============================================
// STATS CALCULATION & RENDERING
// ============================================

function updateStats() {
  const totalRegistered = state.allResidents.length;
  const activeCount = state.allResidents.filter(r => r.active).length;
  const uniqueSectors = new Set(state.allResidents.map(r => r.sector)).size;
  
  document.getElementById('totalRegistered').textContent = totalRegistered;
  document.getElementById('activeCount').textContent = activeCount;
  document.getElementById('sectorCount').textContent = uniqueSectors;
}

// ============================================
// RESIDENT LIST RENDERING
// ============================================

function renderResidentsList(residents) {
  const listContainer = document.getElementById('residentsList');
  
  if (residents.length === 0) {
    listContainer.innerHTML = '<div class="empty-state">No residents found</div>';
    return;
  }
  
  listContainer.innerHTML = residents.map((resident, index) => {
    const initials = getInitials(resident.name);
    const avatarColor = state.avatarColors[index % state.avatarColors.length];
    const statusBadge = resident.active ? 'Active' : 'Inactive';
    const statusClass = resident.active ? 'active' : '';
    
    return `
      <div class="resident-row">
        <div class="avatar ${avatarColor}">${initials}</div>
        <div class="resident-info">
          <div class="resident-name">${escapeHtml(resident.name)}</div>
          <div class="resident-meta">
            ${resident.phone} · ${resident.language}
          </div>
          <div class="resident-badges">
            <span class="badge-pill sector-pill">${escapeHtml(resident.sector)}</span>
            <span class="badge-pill status-pill ${statusClass}">${statusBadge}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================
// SEARCH & FILTER
// ============================================

function handleSearch() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  
  if (!searchTerm) {
    state.filteredResidents = state.allResidents;
  } else {
    state.filteredResidents = state.allResidents.filter(resident => {
      const name = resident.name.toLowerCase();
      const sector = resident.sector.toLowerCase();
      
      return name.includes(searchTerm) || sector.includes(searchTerm);
    });
  }
  
  renderResidentsList(state.filteredResidents);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  
  if (parts.length === 1) {
    // Single word: take first 2 letters
    return parts[0].substring(0, 2).toUpperCase();
  } else {
    // Multiple words: take first letter of first and last name
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

function showLoading(show) {
  const loader = document.getElementById('loadingIndicator');
  if (show) {
    loader.style.display = 'block';
  } else {
    loader.style.display = 'none';
  }
}

// ============================================
// PHONE INPUT FORMATTING
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const phoneInput = document.getElementById('phoneNumber');
  
  // Auto-format phone number as user types (remove non-digits)
  phoneInput.addEventListener('input', (e) => {
    const value = e.target.value.replace(/\D/g, '');
    e.target.value = value.slice(0, 10);
  });
  
  // Prevent non-numeric input
  phoneInput.addEventListener('keypress', (e) => {
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  });
});

// ============================================
// ERROR LOGGING (for debugging)
// ============================================

window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

console.log('Resident Registration Script Loaded');
