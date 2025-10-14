
import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useUserStore } from '../store/useUserStore';
import { router, useSegments } from 'expo-router';
import { scheduleLocalNotification } from '../services/notificationService';

const AuthContext = createContext({ user: null, login: () => { }, logout: () => { } });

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