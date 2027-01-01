importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyACSY4YagZV-f8GD9rlNAaqwKsZmsOPcas',
  authDomain: 'urban-app-25aa7.firebaseapp.com',
  projectId: 'urban-app-25aa7',
  storageBucket: 'urban-app-25aa7.firebasestorage.app',
  messagingSenderId: '242109162427',
  appId: '1:242109162427:web:8a0081c25734ede0939a9e'
});

firebase.messaging().onBackgroundMessage(payload => {
  const notification = payload.notification || {};
  self.registration.showNotification(notification.title || 'New delivery request', {
    body: notification.body || 'Tap to open your Rider Panel.',
    icon: '/favicon.ico',
    data: payload.data || {}
  });
});
