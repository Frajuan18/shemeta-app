// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAGGWCz1JgYF2-_Jnm60Gy_kK2MJoVDEwo",
  authDomain: "shemeta-app-adde1.firebaseapp.com",
  projectId: "shemeta-app-adde1",
  storageBucket: "shemeta-app-adde1.firebasestorage.app",
  messagingSenderId: "628283869280",
  appId: "1:628283869280:web:2f4569cff535ba9e4bdb05",
  measurementId: "G-FKW2WRSBNT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;