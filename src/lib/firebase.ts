/**
 * Firebase initialization.
 *
 * The web config values below are NOT secrets — they identify your project to
 * Google's servers. Real protection comes from Firestore security rules
 * (see firestore.rules), which lock every document to its owner.
 *
 * Fill these in via a local `.env` file (see .env.example). Values must be
 * prefixed EXPO_PUBLIC_ so Expo embeds them in the client bundle.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, type Auth, type Persistence } from 'firebase/auth';
import { getFirestore, initializeFirestore, type Firestore } from 'firebase/firestore';

// getReactNativePersistence exists only in firebase/auth's React Native build,
// which Metro resolves at runtime; it isn't typed on the default entry point.
const { getReactNativePersistence } = require('firebase/auth') as {
  getReactNativePersistence?: (storage: unknown) => Persistence;
};

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Auth with React Native persistence so the session survives app restarts.
let auth: Auth;
try {
  auth =
    typeof getReactNativePersistence === 'function'
      ? initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) })
      : initializeAuth(app);
} catch {
  // initializeAuth throws if already initialized (e.g. Fast Refresh) — reuse it.
  auth = getAuth(app);
}

// Firestore with long-polling auto-detect (works on flaky mobile networks and
// in the Metro/Expo Go environment).
let db: Firestore;
try {
  db = initializeFirestore(app, {
    experimentalAutoDetectLongPolling: true,
  });
} catch {
  db = getFirestore(app);
}

export { app, auth, db };
