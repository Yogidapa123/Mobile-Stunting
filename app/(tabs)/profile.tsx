import React from 'react';
import { Text, View } from 'react-native';
import Screen, { screenStyles } from '@/components/Screen';

export default function ProfileScreen() {
  return (
    <Screen title="Profile">
      <View style={screenStyles.card}>
        <Text style={screenStyles.h}>Kader Posyandu Mawar</Text>
        <Text style={screenStyles.p}>E-Posyandu Mawar v1.0</Text>
      </View>
    </Screen>
  );
}
