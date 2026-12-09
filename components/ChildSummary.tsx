import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { Child } from '@/types';

interface ChildSummaryProps {
  child: Child;
  onPress?: () => void;
  style?: object;
}

export default function ChildSummary({ child, onPress, style }: ChildSummaryProps) {
  const sc = useScale();
  return (
    <Pressable
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      onPress={onPress}
      style={[styles.card, { borderRadius: sc(16), padding: sc(14) }, style]}
    >
      {child.photo ? (
        <Image source={child.photo} contentFit="cover" style={{ width: sc(70), height: sc(70), borderRadius: sc(14) }} />
      ) : (
        <View style={[styles.noPhoto, { width: sc(70), height: sc(70), borderRadius: sc(14) }]}>
          <MaterialCommunityIcons name="baby-face-outline" size={sc(36)} color={Colors.primary} />
        </View>
      )}
      <View style={{ marginLeft: sc(12), flex: 1 }}>
        <Text style={[styles.name, { fontSize: sc(16) }]} numberOfLines={1}>{child.name}</Text>
        <Text style={[styles.age, { fontSize: sc(13) }]}>{child.ageLabel}</Text>
        <View style={[styles.row, { marginTop: sc(4) }]}>
          <View style={[styles.icon, { width: sc(28), height: sc(28), borderRadius: sc(8) }]}>
            <MaterialCommunityIcons name="paw" size={sc(18)} color="#1747D4" />
          </View>
          <View style={{ marginLeft: sc(8) }}>
            <Text style={[styles.label, { fontSize: sc(12) }]}>Orang Tua</Text>
            <Text style={[styles.parent, { fontSize: sc(12) }]}>{child.parent}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  noPhoto: { backgroundColor: Colors.cardBlue, alignItems: 'center', justifyContent: 'center' },
  name: { fontWeight: '700', color: Colors.navy },
  age: { color: Colors.navy, marginTop: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  icon: { backgroundColor: '#EEF3FF', alignItems: 'center', justifyContent: 'center' },
  label: { color: Colors.navy, fontWeight: '300' },
  parent: { color: Colors.navy, fontWeight: '700' },
});
