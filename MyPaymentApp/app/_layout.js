// // FILE: app/_layout.js
// import { Stack } from 'expo-router';
// import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
// import { ActivityIndicator } from 'react-native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { AuthProvider } from '../context/AuthContext';
// import { useEffect } from 'react';
// import { registerForPushNotificationsAsync } from '../services/notificationService';

// function RootNavigator() {
//   return (
//       <Stack screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="index" />
//         <Stack.Screen name="history" />
//         <Stack.Screen name="wallet" />
//         <Stack.Screen name="profile" />
//         <Stack.Screen name="chart" />
//         <Stack.Screen name="ai-assistant" />
//         <Stack.Screen name="settings" />
//         <Stack.Screen name="notifications" />
//         <Stack.Screen name="alerts" />
//         <Stack.Screen name="select-guardian" />
//         <Stack.Screen name="tutorial" />
//         <Stack.Screen name="feedback" />
//         <Stack.Screen name="contact-history" />
//         <Stack.Screen name="top-up-method" />
//         <Stack.Screen name="top-up-store" />
//         <Stack.Screen name="top-up" />
//         <Stack.Screen name="select-card" />
//         <Stack.Screen name="top-up-receipt" />
//         <Stack.Screen name="add-card" />
//         <Stack.Screen name="verify-otp" />
        
//         <Stack.Screen name="(auth)" />
//         <Stack.Screen name="(transaction)" options={{ presentation: 'fullScreenModal' }} />
//         <Stack.Screen name="(verify)" options={{ presentation: 'fullScreenModal' }} />
//         <Stack.Screen name="pin" options={{ presentation: 'modal' }} />
//         <Stack.Screen name="scan" options={{ presentation: 'modal' }} />
//         <Stack.Screen name="transaction-detail" options={{ presentation: 'modal' }} />
//       </Stack>
//   );
// }

// export default function RootLayout() {
//   let [fontsLoaded] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  
//   useEffect(() => {
//     registerForPushNotificationsAsync();
//   }, []);

//   if (!fontsLoaded) {
//     return <ActivityIndicator style={{flex: 1}} size="large" />;
//   }

//   return (
//     <AuthProvider>
//       <SafeAreaProvider>
//         <RootNavigator />
//       </SafeAreaProvider>
//     </AuthProvider>
//   );
// }

import { Stack, SplashScreen } from 'expo-router';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../context/AuthContext';
import { useEffect } from 'react';
import { registerForPushNotificationsAsync } from '../services/notificationService';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
 return (
   <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name="index" />
    <Stack.Screen name="history" />
    <Stack.Screen name="wallet" />
    <Stack.Screen name="profile" />
    <Stack.Screen name="chart" />
    <Stack.Screen name="ai-assistant" />
    <Stack.Screen name="settings" />
    <Stack.Screen name="notifications" />
    <Stack.Screen name="alerts" />
    <Stack.Screen name="select-guardian" />
    <Stack.Screen name="tutorial" />
    <Stack.Screen name="feedback" />
    <Stack.Screen name="contact-history" />
    <Stack.Screen name="top-up-method" />
    <Stack.Screen name="top-up-store" />
    <Stack.Screen name="top-up" />
    <Stack.Screen name="select-card" />
    <Stack.Screen name="top-up-receipt" />
    <Stack.Screen name="add-card" />
    <Stack.Screen name="verify-otp" />
    
    <Stack.Screen name="(auth)" />
    <Stack.Screen name="(transaction)" options={{ presentation: 'fullScreenModal' }} />
    <Stack.Screen name="(verify)" options={{ presentation: 'fullScreenModal' }} />
    <Stack.Screen name="pin" options={{ presentation: 'modal' }} />
    <Stack.Screen name="scan" options={{ presentation: 'modal' }} />
    <Stack.Screen name="transaction-detail" options={{ presentation: 'modal' }} />
   </Stack>
 );
}

export default function RootLayout() {
 const [fontsLoaded, fontError] = useFonts({ 
  Inter_400Regular, 
  Inter_500Medium, 
  Inter_600SemiBold, 
  Inter_700Bold 
 });
 
 useEffect(() => {
  registerForPushNotificationsAsync();
 }, []);

 useEffect(() => {
  if (fontsLoaded || fontError) {
   SplashScreen.hideAsync();
  }
 }, [fontsLoaded, fontError]);

 if (!fontsLoaded && !fontError) {
  return null;
 }

 return (
  <AuthProvider>
   <SafeAreaProvider>
    <RootNavigator />
   </SafeAreaProvider>
  </AuthProvider>
 );
}