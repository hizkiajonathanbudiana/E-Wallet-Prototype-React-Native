// FILE: app/(transaction)/_layout.js
import { Stack } from 'expo-router';
import React from 'react';

export default function TransactionLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="transfer" />
      <Stack.Screen name="send" />
      <Stack.Screen name="confirm" />
      <Stack.Screen name="receipt" />
      <Stack.Screen name="categorize" />
      <Stack.Screen name="add-contact" />
    </Stack>
  );
}