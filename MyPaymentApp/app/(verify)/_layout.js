import { Stack } from 'expo-router';

export default function VerifyLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="faceCheck" options={{ headerShown: false }} />
      <Stack.Screen name="nameCheck" options={{ headerShown: false }} />
      <Stack.Screen name="warning" options={{ headerShown: false }} />
      <Stack.Screen name="success" options={{ headerShown: false }} />
    </Stack>
  );
}