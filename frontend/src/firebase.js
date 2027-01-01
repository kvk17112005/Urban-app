import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getMessaging, getToken, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: 'AIzaSyACSY4YagZV-f8GD9rlNAaqwKsZmsOPcas',
  authDomain: 'urban-app-25aa7.firebaseapp.com',
  projectId: 'urban-app-25aa7',
  storageBucket: 'urban-app-25aa7.firebasestorage.app',
  messagingSenderId: '242109162427',
  appId: '1:242109162427:web:8a0081c25734ede0939a9e',
  measurementId: 'G-YE48EC0M0T'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user.getIdToken();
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
