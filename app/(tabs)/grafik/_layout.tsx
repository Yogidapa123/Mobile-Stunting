import React from 'react';
import { Stack } from 'expo-router';

export default function GrafikLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#fff' } }} />;
}
