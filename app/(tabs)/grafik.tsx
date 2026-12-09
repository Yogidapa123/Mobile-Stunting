import React from 'react';
import { Text, View } from 'react-native';
import Screen, { screenStyles } from '@/components/Screen';
import { Colors } from '@/constants/Colors';

const DATA = [
  { label: 'Normal', value: 62, color: '#4CAF7A' },
  { label: 'Berisiko', value: 25, color: '#FFB74D' },
  { label: 'Stunting', value: 13, color: Colors.red },
];

export default function GrafikScreen() {
  return (
    <Screen title="Grafik">
      <View style={screenStyles.card}>
        <Text style={screenStyles.h}>Status Gizi Anak (%)</Text>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 180, marginTop: 16 }}>
          {DATA.map((d) => (
            <View key={d.label} style={{ alignItems: 'center' }}>
              <Text style={{ color: Colors.navy, fontWeight: '700' }}>{d.value}%</Text>
              <View style={{ width: 48, height: d.value * 2, backgroundColor: d.color, borderRadius: 10, marginTop: 4 }} />
              <Text style={[screenStyles.p, { marginTop: 6 }]}>{d.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
