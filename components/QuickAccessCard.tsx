import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';

interface QuickAccessCardProps {
  title: string;
  background: string;
  icon: React.ReactNode;
  onPress: () => void;
}

export default function QuickAccessCard({ title, background, icon, onPress }: QuickAccessCardProps) {
  const sc = useScale();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: background, width: sc(122), height: sc(111), borderRadius: sc(10), opacity: pressed ? 0.8 : 1 },
      ]}
    >
      {icon}
      <Text style={[styles.title, { fontSize: sc(16), marginTop: sc(8) }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', justifyContent: 'center' },
  title: { fontWeight: '500', color: Colors.navy, textAlign: 'center' },
});
