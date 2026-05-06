import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC5PU01L6VlIDRjZzu0IMeTj4j7x5QFI1A",
  authDomain: "myroutine-a0151.firebaseapp.com",
  projectId: "myroutine-a0151",
  storageBucket: "myroutine-a0151.firebasestorage.app",
  messagingSenderId: "885363148664",
  appId: "1:885363148664:web:dd2b1b5f1898ab8d0bea8d",
  measurementId: "G-3BBVPDDY3R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
