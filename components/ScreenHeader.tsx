import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';

interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
}

export default function ScreenHeader({ title, onBack }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();
  const sc = useScale();
  return (
    <View style={[styles.header, { paddingTop: insets.top + sc(16), paddingBottom: sc(18) }]}>
      <Pressable
        accessibilityLabel="Kembali"
        onPress={onBack}
        style={[styles.back, { width: sc(36), height: sc(36), borderRadius: sc(10), left: sc(32), top: insets.top + sc(14) }]}
      >
        <Ionicons name="chevron-back" size={sc(22)} color={Colors.primary} />
      </Pressable>
      <Text style={[styles.title, { fontSize: sc(18) }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', justifyContent: 'center' },
  title: { fontWeight: '700', color: Colors.navy },
  back: {
    position: 'absolute',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
});
