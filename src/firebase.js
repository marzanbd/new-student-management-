import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBs7Ubp8geZNI58o2tdMBSJnB-ia0O-u-8",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "poly-routine.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "poly-routine",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "poly-routine.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "561734557894",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:561734557894:web:f612694361c22efe5ef7c7",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-BJJHEC362E"
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== '' &&
  !firebaseConfig.apiKey.includes('YOUR_')
);

let app = null;
let auth = null;
let db = null;
let googleProvider = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
    console.log('[PolyRoutine] Firebase connected successfully to project:', firebaseConfig.projectId);
  } catch (err) {
    console.warn('[PolyRoutine] Firebase initialization error, continuing in offline mode:', err);
  }
}

/**
 * Cloud Sync Helpers with error handling
 */
export async function syncUserDataToCloud(uid, data) {
  if (!db || !uid) return { success: false, error: 'Firestore database not initialized or missing UID' };
  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, {
      ...data,
      lastSyncedAt: new Date().toISOString()
    }, { merge: true });
    return { success: true };
  } catch (err) {
    console.warn('[PolyRoutine] Cloud sync failed (check Firestore rules/network):', err.message);
    return { success: false, error: err.message, code: err.code };
  }
}

export async function fetchUserDataFromCloud(uid) {
  if (!db || !uid) return null;
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (err) {
    console.warn('[PolyRoutine] Cloud fetch failed:', err.message);
    return null;
  }
}

export function getFirebaseErrorMessage(error) {
  if (!error) return 'An unexpected error occurred. Please try again.';
  const code = error.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
      return 'Invalid email or password. Please verify your credentials and try again.';
    case 'auth/user-not-found':
      return 'No account found with this email. Please sign up first.';
    case 'auth/email-already-in-use':
      return 'This email address is already registered. Please sign in instead.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/network-request-failed':
      return 'Network connection failed. Please check your internet connection.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing authentication.';
    case 'auth/too-many-requests':
      return 'Access temporarily disabled due to many failed attempts. Please try again later.';
    default:
      return error.message || 'Authentication error. Please try again.';
  }
}

export { app, auth, db, googleProvider };
export default app;

