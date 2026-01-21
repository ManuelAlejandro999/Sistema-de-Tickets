// Firebase initialization (modular SDK)
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';

// Firebase config provided by the user
const firebaseConfig = {
  apiKey: "AIzaSyCgnHNEKaWnb1QtdkR0IiiUPidwfeItFY4",
  authDomain: "practica5-f4658.firebaseapp.com",
  projectId: "practica5-f4658",
  storageBucket: "practica5-f4658.firebasestorage.app",
  messagingSenderId: "23977938510",
  appId: "1:23977938510:web:f717e1b31125a3fb0e7d1f",
  measurementId: "G-BLGJ77XL2R"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Analytics only when available (browser env).
// getAnalytics will throw on non-browser environments (or if analytics isn't available),
// so we guard it.
let analytics;
try {
  // Analytics requires a window with document; wrap in try/catch to avoid runtime errors
  analytics = typeof window !== 'undefined' ? getAnalytics(app) : undefined;
} catch (err) {
  // In development or non-browser environments this may fail; ignore safely.
  analytics = undefined;
}

// Helpful debug log in development
if (process.env.NODE_ENV !== 'production') {
  // eslint-disable-next-line no-console
  console.log('[firebase] initialized', { projectId: firebaseConfig.projectId, analytics: !!analytics });
}

// Firestore instance
const db = getFirestore(app);

// Auth: sign in anonymously so client can write when rules require authenticated users
const auth = getAuth(app);
// Try anonymous sign-in (safe to call repeatedly in dev). We log success/failure for debugging.
signInAnonymously(auth)
  .then(() => {
    // eslint-disable-next-line no-console
    console.log('[firebase] signed in anonymously');
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.warn('[firebase] anonymous sign-in failed:', err && err.code, err && err.message);
  });

// Export grouped named exports (including db and auth) to make imports simpler and avoid accidental omission
export { app, analytics, firebaseConfig, db, auth };
