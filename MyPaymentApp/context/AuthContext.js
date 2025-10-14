// // // FILE: context/AuthContext.js
// // import React, { createContext, useContext, useState, useEffect } from 'react';
// // import { useUserStore } from '../store/useUserStore';
// // import { router, useSegments } from 'expo-router';
// // import { scheduleLocalNotification } from '../services/notificationService';

// // const AuthContext = createContext({ user: null, login: () => {}, logout: () => {} });

// // export function useAuth() {
// //   return useContext(AuthContext);
// // }

// // function useProtectedRoute(user) {
// //   const segments = useSegments();
// //   const isInitialized = useUserStore((state) => state.isInitialized);

// //   useEffect(() => {
// //     if (!isInitialized) return;
// //     const inApp = segments[0] !== '(auth)';
// //     if (!user && inApp) {
// //       router.replace('/(auth)/login');
// //     } else if (user && segments[0] === '(auth)') {
// //       router.replace('/');
// //     }
// //   }, [user, segments, isInitialized]);
// // }

// // export function AuthProvider({ children }) {
// //   const [user, setUser] = useState(null);
// //   useProtectedRoute(user);

// //   const login = (userId) => {
// //     const { users, setCurrentUser, clearPendingNotifications } = useUserStore.getState();
// //     const userData = users[userId];

// //     if (userData) {
// //         setUser(userData);
// //         setCurrentUser(userId);

// //         if (!userData.hasSeenTutorial) {
// //             setTimeout(() => { router.push('/tutorial'); }, 500);
// //         }
// //         if (userData.pendingNotifications && userData.pendingNotifications.length > 0) {
// //             userData.pendingNotifications.forEach(notif => {
// //                 scheduleLocalNotification({ title: notif.title, body: notif.body });
// //             });
// //             clearPendingNotifications(userId);
// //         }
// //         // Hapus navigasi dari sini, biarkan useProtectedRoute yang bekerja
// //         // router.replace('/'); 
// //     }
// //   };

// //   const logout = () => {
// //     const { setCurrentUser } = useUserStore.getState();
// //     setUser(null);
// //     setCurrentUser(null);
// //     // Navigasi ditangani oleh useProtectedRoute
// //   };

// //   return (
// //     <AuthContext.Provider value={{ user, login, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // }

// // FILE: context/AuthContext.js
// import React, { createContext, useContext, useEffect, useMemo } from 'react';
// import { useUserStore } from '../store/useUserStore';
// import { router, useSegments } from 'expo-router';
// import { scheduleLocalNotification } from '../services/notificationService';

// const AuthContext = createContext({ user: null, login: () => {}, logout: () => {} });

// export function useAuth() {
//   return useContext(AuthContext);
// }

// function useProtectedRoute(user) {
//   const segments = useSegments();
//   const isInitialized = useUserStore((state) => state.isInitialized);

//   useEffect(() => {
//     if (!isInitialized) return;
//     const inAppGroup = segments[0] !== '(auth)';

//     // Jika user belum login dan berada di dalam aplikasi, kembalikan ke login
//     if (!user && inAppGroup) {
//       router.replace('/(auth)/login');
//     } 
//     // Jika user sudah login dan berada di halaman auth, arahkan ke home
//     else if (user && !inAppGroup) {
//       router.replace('/');
//     }
//   }, [user, segments, isInitialized]);
// }

// export function AuthProvider({ children }) {
//   const { users, currentUser, login: storeLogin, logout: storeLogout, isInitialized } = useUserStore();
  
//   // Menggunakan useMemo agar objek user stabil dan hanya berubah jika data relevan berubah
//   const user = useMemo(() => currentUser ? users[currentUser] : null, [currentUser, users]);
  
//   useProtectedRoute(user);

//   // Efek ini akan berjalan saat user login
//   useEffect(() => {
//     if (isInitialized && user) {
//         // 1. Cek apakah tutorial perlu ditampilkan
//         if (!user.hasSeenTutorial) {
//             const timer = setTimeout(() => {
//                 router.push('/tutorial');
//             }, 500);
//             return () => clearTimeout(timer); // Cleanup timer
//         }

//         // 2. Proses notifikasi yang tertunda
//         if (user.pendingNotifications && user.pendingNotifications.length > 0) {
//             const { clearPendingNotifications } = useUserStore.getState();
//             user.pendingNotifications.forEach(notif => {
//                 scheduleLocalNotification({ title: notif.title, body: notif.body });
//             });
//             clearPendingNotifications(user.id);
//         }
//     }
//   }, [user, isInitialized]);


//   return (
//     <AuthContext.Provider value={{ user, login: storeLogin, logout: storeLogout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useUserStore } from '../store/useUserStore';
import { router, useSegments } from 'expo-router';
import { scheduleLocalNotification } from '../services/notificationService';

const AuthContext = createContext({ user: null, login: () => {}, logout: () => {} });

export function useAuth() {
 return useContext(AuthContext);
}

function useProtectedRoute(user) {
 const segments = useSegments();
 const isInitialized = useUserStore((state) => state.isInitialized);

 useEffect(() => {
  if (!isInitialized) return;
  const inAppGroup = segments[0] !== '(auth)';

  if (!user && inAppGroup) {
   router.replace('/(auth)/login');
  } 
  else if (user && !inAppGroup) {
   router.replace('/');
  }
 }, [user, segments, isInitialized]);
}

export function AuthProvider({ children }) {
 const { users, currentUser, login: storeLogin, logout: storeLogout, isInitialized } = useUserStore();
 
 const user = useMemo(() => currentUser ? users[currentUser] : null, [currentUser, users]);
 
 useProtectedRoute(user);

 useEffect(() => {
  if (isInitialized && user) {
    if (!user.hasSeenTutorial) {
      const timer = setTimeout(() => {
        router.push('/tutorial');
      }, 500);
      return () => clearTimeout(timer);
    }

    if (user.pendingNotifications && user.pendingNotifications.length > 0) {
      const { clearPendingNotifications } = useUserStore.getState();
      user.pendingNotifications.forEach(notif => {
        scheduleLocalNotification({ title: notif.title, body: notif.body });
      });
      clearPendingNotifications(user.id);
    }
  }
 }, [user, isInitialized]);


 return (
  <AuthContext.Provider value={{ user, login: storeLogin, logout: storeLogout }}>
   {children}
  </AuthContext.Provider>
 );
}