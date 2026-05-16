import { initializeApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";
import { getFunctions, Functions } from "firebase/functions";

// Firebase configuration with fallback to environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDNYisBJCAmpSSDA9CQrrkCvmHv60jlYTs",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "onlinechatingsystem.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "onlinechatingsystem",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "onlinechatingsystem.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "105033714378069995508",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:105033714378069995508:web:1d895f22d1960ee0062032",
};

let app: any;
let auth: Auth | null;
let db: Firestore | null;
let storage: FirebaseStorage | null;
let functions: Functions | null;

try {
  // Validate Firebase configuration
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    throw new Error("Firebase configuration is incomplete");
  }
  
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  functions = getFunctions(app);
  
  console.log("Firebase initialized successfully");
} catch (error: any) {
  console.error("Firebase initialization failed:", error.message);
  
  // Create a mock auth object for development
  auth = {
    app: null,
    name: "MockAuth",
    config: {},
    setPersistence: () => {},
    useDeviceLanguage: () => {},
    useSettingsPersistence: () => {},
    currentUser: null,
    signInWithEmailAndPassword: () => Promise.reject(new Error("Firebase not initialized")),
    createUserWithEmailAndPassword: () => Promise.reject(new Error("Firebase not initialized")),
    signOut: () => Promise.reject(new Error("Firebase not initialized")),
    onAuthStateChanged: () => () => {},
    signInAnonymously: () => Promise.reject(new Error("Firebase not initialized")),
    signInWithCustomToken: () => Promise.reject(new Error("Firebase not initialized")),
    signInWithPopup: () => Promise.reject(new Error("Firebase not initialized")),
    signInWithRedirect: () => Promise.reject(new Error("Firebase not initialized")),
    updateCurrentUser: () => Promise.reject(new Error("Firebase not initialized")),
    signOutAndDelete: () => Promise.reject(new Error("Firebase not initialized")),
    getRedirectResult: () => Promise.reject(new Error("Firebase not initialized")),
  } as unknown as Auth;
  
  db = null;
  storage = null;
  functions = null;
  
  console.warn("Using mock Firebase services - please check your configuration");
}

// Type guard function
function isAuthInitialized(auth: Auth | null): auth is Auth {
  return auth !== null && 'currentUser' in auth;
}

export default auth;
export { app, db, storage, functions, isAuthInitialized };
