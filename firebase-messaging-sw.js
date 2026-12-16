importScripts("https://www.gstatic.com/firebasejs/11.0.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.0.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDOrryntyG3nYIej6LZ94q7AnI3-n6T_fU",
  authDomain: "nur-messenger-4a1f2.firebaseapp.com",
  projectId: "nur-messenger-4a1f2",
  storageBucket: "nur-messenger-4a1f2.firebasestorage.app",
  messagingSenderId: "454575364701",
  appId: "1:454575364701:web:8fdd8626021f589cf14bb4"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Life Line";
  const body = payload.notification?.body || "New message received";
  self.registration.showNotification(title, {
    body
  });
});
