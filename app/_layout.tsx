import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AnimatedSplash from '@/components/AnimatedSplash';
import { useAuth } from '@/services/auth';

export default function RootLayout() {
  const { ready, user } = useAuth();
  const [splashDone, setSplashDone] = useState(false);
  const finish = useCallback(() => setSplashDone(true), []);
  const loggedIn = !!user;

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={loggedIn}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="article/[id]" />
            <Stack.Screen name="article/add" />
            <Stack.Screen name="child/[id]" />
            <Stack.Screen name="child/add" />
            <Stack.Screen name="child/photo" />
            <Stack.Screen name="child/edit" />
            <Stack.Screen name="laporan" />
            <Stack.Screen name="personal-info" />
            <Stack.Screen name="profile-settings" />
          </Stack.Protected>
          <Stack.Protected guard={!loggedIn}>
            <Stack.Screen name="login" />
            <Stack.Screen name="register" />
          </Stack.Protected>
          <Stack.Screen name="reset-password" />
        </Stack>
        {!splashDone && <AnimatedSplash ready={ready} onFinish={finish} />}
      </View>
    </SafeAreaProvider>
  );
}
