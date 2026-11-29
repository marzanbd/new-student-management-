import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBs7Ubp8geZNI58o2tdMBSJnB-ia0O-u-8',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'poly-routine.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'poly-routine',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'poly-routine.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '561734557894',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:561734557894:web:f612694361c22efe5ef7c7',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-BJJHEC362E'
};

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;
let db: Firestore | null = null;

try {
  const existingApps = getApps();
  app = existingApps.length > 0 ? existingApps[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });
  // Always-online Firestore instance (memory cache — avoids stale IndexedDB mutation queues across HMR/tabs)
  db = getFirestore(app);
} catch (err) {
  console.warn('Firebase initialization skipped:', err);
}

export { app, auth, googleProvider, db };
