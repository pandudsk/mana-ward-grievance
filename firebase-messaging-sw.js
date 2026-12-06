// Mana Ward — Background Push Notification Service Worker (FCM)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
importScripts('/firebase-config.js');

if (self.MANA_WARD_FIREBASE && !self.MANA_WARD_FIREBASE.apiKey.startsWith('REPLACE_')) {
  firebase.initializeApp(self.MANA_WARD_FIREBASE);
  const messaging = firebase.messaging();

  messaging.onBackgroundMessage((payload) => {
    const title = (payload.notification && payload.notification.title) || 'Mana Ward — కొత్త ఫిర్యాదు';
    const options = {
      body: (payload.notification && payload.notification.body) || 'మీ వార్డులో కొత్త ఫిర్యాదు నమోదైంది.',
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      vibrate: [200, 100, 200],
      data: payload.data || { url: '/' }
    };
    self.registration.showNotification(title, options);
  });
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
