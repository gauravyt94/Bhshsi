// Import Firebase compat scripts (v9 backwards compatibility specifically for Service Workers)
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker
const firebaseConfig = {
    apiKey: "AIzaSyDJ0nSLIeDzO-PkAH_CIXIyap-oDDY8ue0",
    authDomain: "auraapp-65301.firebaseapp.com",
    databaseURL: "https://auraapp-65301-default-rtdb.firebaseio.com",
    projectId: "auraapp-65301",
    storageBucket: "auraapp-65301.firebasestorage.app",
    messagingSenderId: "724339614365",
    appId: "1:724339614365:web:c0d42f72f75fe5b0892a74"
};

firebase.initializeApp(firebaseConfig);

// Retrieve an instance of Firebase Messaging so that it can handle background messages.
const messaging = firebase.messaging();

// Listen to Background / Closed App notifications
messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);

    const notificationTitle = payload.notification?.title || payload.data?.title || 'Game Update';
    const notificationOptions = {
        body: payload.notification?.body || payload.data?.message || 'Tap to see more.',
        icon: payload.notification?.image || payload.data?.icon || 'https://via.placeholder.com/100/18181b/06b6d4?text=LOGO',
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});