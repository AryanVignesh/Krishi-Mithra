// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-9561739443-534c0",
  "appId": "1:424058181488:web:748a1175fe89900708a1b5",
  "storageBucket": "studio-9561739443-534c0.firebasestorage.app",
  "apiKey": "AIzaSyCDdxB60nP3UNgpMf4kDdRLt6UT1t-zltY",
  "authDomain": "studio-9561739443-534c0.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "424058181488"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
