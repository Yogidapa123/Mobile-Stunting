import React from 'react';
import { Tabs } from 'expo-router';
import BottomNavigation from '@/components/BottomNavigation';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomNavigation {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="grafik" />
      <Tabs.Screen name="artikel" />
      <Tabs.Screen name="data-anak" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
