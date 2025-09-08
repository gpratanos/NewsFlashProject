
// This file must be in the public folder.

importScripts('https://www.gstatic.com/firebasejs/10.12.3/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.3/firebase-messaging-compat.js');

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: "newsroom-2024.firebaseapp.com",
    projectId: "newsroom-2024",
    storageBucket: "newsroom-2024.appspot.com",
    messagingSenderId: "367258383836",
    appId: "1:367258383836:web:600e84c9651a82d00c3b53"
};


firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/favicon.ico' // You might want to change this to a proper icon
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
