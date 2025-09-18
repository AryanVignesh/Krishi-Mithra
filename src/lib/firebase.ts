// src/lib/firebase.ts
// Import the functions you need from the SDKs
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // if you plan to use Firestore
import { getStorage } from "firebase/storage";     // if you plan to use Storage

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCDdxB60nP3UNgpMf4kDdRLt6UT1t-zltY",
  authDomain: "studio-9561739443-534c0.firebaseapp.com",
  projectId: "studio-9561739443-534c0",
  storageBucket: "studio-9561739443-534c0.appspot.com",
  messagingSenderId: "424058181488",
  appId: "1:424058181488:web:748a1175fe89900708a1b5"
};


// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
