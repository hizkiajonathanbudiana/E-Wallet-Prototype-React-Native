// // // FILE: services/notificationService.js
// // import * as Notifications from 'expo-notifications';

// // Notifications.setNotificationHandler({
// //   handleNotification: async () => ({
// //     shouldShowAlert: true,
// //     shouldPlaySound: true,
// //     shouldSetBadge: false,
// //   }),
// // });

// // export async function registerForPushNotificationsAsync() {
// //   const { status: existingStatus } = await Notifications.getPermissionsAsync();
// //   let finalStatus = existingStatus;
// //   if (existingStatus !== 'granted') {
// //     const { status } = await Notifications.requestPermissionsAsync();
// //     finalStatus = status;
// //   }
// //   if (finalStatus !== 'granted') {
// //     console.log('Notification permission not granted.');
// //     return;
// //   }
// // }

// // //                       PERBAIKAN DI SINI vvvv
// // export async function scheduleLocalNotification({ title, body, data = {} }) {
// //   await Notifications.scheduleNotificationAsync({
// //     content: {
// //       title,
// //       body,
// //       data, // Sekarang 'data' dijamin selalu sebuah objek
// //     },
// //     trigger: null,
// //   });
// // }

// // FILE: services/notificationService.js
// import * as Notifications from 'expo-notifications';

// // Konfigurasi bagaimana notifikasi ditampilkan saat aplikasi terbuka
// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true, // Baris ini bisa dihapus atau dibiarkan, tapi yang di bawah lebih modern
//     shouldPlaySound: true,
//     shouldSetBadge: false,
//     // Tambahkan dua baris ini untuk menggantikan shouldShowAlert
//     shouldShowBanner: true, // Untuk banner notifikasi di iOS
//     shouldShowList: true, // Untuk daftar notifikasi di Android
//   }),
// });

// // Fungsi untuk meminta izin notifikasi
// export async function registerForPushNotificationsAsync() {
//   const { status: existingStatus } = await Notifications.getPermissionsAsync();
//   let finalStatus = existingStatus;
//   if (existingStatus !== 'granted') {
//     const { status } = await Notifications.requestPermissionsAsync();
//     finalStatus = status;
//   }
//   if (finalStatus !== 'granted') {
//     console.log('Notification permission not granted.');
//     return;
//   }
// }

// // Fungsi untuk mengirim notifikasi lokal
// export async function scheduleLocalNotification({ title, body, data = {} }) {
//   await Notifications.scheduleNotificationAsync({
//     content: {
//       title,
//       body,
//       data,
//     },
//     trigger: null, // Kirim sekarang
//   });
// }

import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
 handleNotification: async () => ({
  shouldPlaySound: true,
  shouldSetBadge: false,
  shouldShowAlert: true,
 }),
});

export async function registerForPushNotificationsAsync() {
 const { status: existingStatus } = await Notifications.getPermissionsAsync();
 let finalStatus = existingStatus;
 if (existingStatus !== 'granted') {
  const { status } = await Notifications.requestPermissionsAsync();
  finalStatus = status;
 }
 if (finalStatus !== 'granted') {
  console.log('Notification permission not granted.');
  return;
 }
}

export async function scheduleLocalNotification({ title, body, data = {} }) {
 await Notifications.scheduleNotificationAsync({
  content: {
   title,
   body,
   data,
  },
  trigger: null,
 });
}