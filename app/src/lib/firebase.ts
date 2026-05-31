import { initializeApp, getApps } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// NOTE: For production, move this into environment variables (Vite: import.meta.env).
const firebaseConfig = {
  apiKey: 'AIzaSyAjSEBJxRdZhTZF95UNHzHEzKZXtw3LLVg',
  authDomain: 'gagachat-app.firebaseapp.com',
  projectId: 'gagachat-app',
  storageBucket: 'gagachat-app.firebasestorage.app',
  messagingSenderId: '321723860517',
  appId: '1:321723860517:web:5df6ad463ead1640d3a1cc',
  measurementId: 'G-HDVDXKHZBJ',
};

const app = (() => {
  // Prevent "Firebase App named '[DEFAULT]' already exists" during HMR.
  const existing = getApps();
  if (existing.length) return existing[0];
  return initializeApp(firebaseConfig);
})();

// Analytics is optional; it can fail on unsupported environments.
let analytics: ReturnType<typeof getAnalytics> | undefined;
(async () => {
  try {
    if (await isSupported()) analytics = getAnalytics(app);
  } catch {
    // ignore
  }
})();

export const firebaseApp = app;
export { analytics };

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Re-export commonly used Firestore/Storage helpers for convenience.
export {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  limit,
  startAfter,
  serverTimestamp,
  arrayUnion,
  arrayRemove,
  Timestamp,
} from 'firebase/firestore';

export type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';

