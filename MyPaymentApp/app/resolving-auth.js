import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import useUserStore from '../store/useUserStore';
import { Colors } from '../constants/Colors';

export default function ResolvingAuthScreen() {
  const { currentUser } = useUserStore();

  useEffect(() => {
    // Beri sedikit waktu agar state benar-benar ter-update
    setTimeout(() => {
      if (currentUser) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 100); // Penundaan singkat untuk memastikan state konsisten
  }, [currentUser]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});