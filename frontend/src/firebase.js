import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getMessaging, getToken, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user.getIdToken();
  } catch (error) {
    const messages = {
      'auth/unauthorized-domain': 'This website domain is not authorized in Firebase Authentication.',
      'auth/popup-blocked': 'Google sign-in popup was blocked. Allow popups and try again.',
      'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
      'auth/cancelled-popup-request': 'Another sign-in popup is already open.',
      'auth/operation-not-supported-in-this-environment': 'Google sign-in is not supported in this browser.'
    };
    throw new Error(messages[error?.code] || error?.message || 'Google sign-in failed.');
  }
}

export async function enablePushNotifications() {
  if (!(await isSupported())) throw new Error('Push notifications are not supported in this browser.');
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') throw new Error('Notification permission is required.');
  const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;
  if (!vapidKey) throw new Error('Firebase VAPID key is not configured.');
  return getToken(getMessaging(app), { vapidKey, serviceWorkerRegistration: registration });
}
