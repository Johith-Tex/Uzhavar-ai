// src/services/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';

// ⚠️  Replace with your Firebase project config from Firebase Console
// Go to: Firebase Console → Project Settings → Your Apps → Web App → Config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// ── Auth ──────────────────────────────────────────────────────────────────────
export const signInAnon = () => signInAnonymously(auth);
export const onAuthChange = (cb) => onAuthStateChanged(auth, cb);

// ── Chat History ──────────────────────────────────────────────────────────────
export const saveChatMessage = async (userId, message) => {
  try {
    return await addDoc(collection(db, 'chats', userId, 'messages'), {
      ...message,
      timestamp: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Firebase save failed (offline mode):', err.message);
    return null;
  }
};

export const getChatHistory = async (userId, limitCount = 50) => {
  try {
    const q = query(
      collection(db, 'chats', userId, 'messages'),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() })).reverse();
  } catch (err) {
    console.warn('Firebase fetch failed (offline mode):', err.message);
    return [];
  }
};

// ── Weather Cache ─────────────────────────────────────────────────────────────
export const saveWeatherData = async (location, data) => {
  try {
    return await addDoc(collection(db, 'weather_cache'), {
      location, data, cachedAt: serverTimestamp()
    });
  } catch (err) { return null; }
};

// ── User Feedback ─────────────────────────────────────────────────────────────
export const saveFeedback = async (userId, messageId, rating) => {
  try {
    return await addDoc(collection(db, 'feedback'), {
      userId, messageId, rating, timestamp: serverTimestamp()
    });
  } catch (err) { return null; }
};

// ── Session Analytics ─────────────────────────────────────────────────────────
export const logSession = async (userId, data) => {
  try {
    return await addDoc(collection(db, 'sessions'), {
      userId, ...data, timestamp: serverTimestamp()
    });
  } catch (err) { return null; }
};
