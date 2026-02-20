// Set USE_FIREBASE = true to use Firestore for public, shareable weekly links.
// Set USE_FIREBASE = false for pure localStorage (keeps data on the admin device).
const USE_FIREBASE = false;

// Simple admin password (client-side). Change this before publishing.
// We hash it in app.js with SHA-256 for comparison.
const ADMIN_PASSWORD_PLAIN = "change-me-strong-pass";

// Firebase config (only if USE_FIREBASE = true)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Optional: Firebase admin login (if you prefer Firebase Auth over the client password)
const FIREBASE_ADMIN = {
  email: "admin@example.com",
  password: "set-strong-password-here"
};
