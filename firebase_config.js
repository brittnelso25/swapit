// Firebase Configuration for Swap It
// Project: swap-it-c52e3
// SDK: Firebase JS SDK v9 (modular) - compatible with Expo SDK 55

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "swap-it-c52e3.firebaseapp.com",
  projectId: "swap-it-c52e3",
  storageBucket: "swap-it-c52e3.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);

// Analytics (web only)
export const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);

export default app;

// FCM Push Notifications Setup
// For Expo, use expo-notifications with FCM
// Android: add google-services.json to project root
// iOS: add GoogleService-Info.plist to ios/ folder
// FCM Server Key: set in Firebase Console > Project Settings > Cloud Messaging

export const FCM_CONFIG = {
  projectId: 'swap-it-c52e3',
  serverKey: 'YOUR_FCM_SERVER_KEY',
};
