import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Tabs } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';

type TabBar = NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>;
type BottomTabBarProps = Parameters<TabBar>[0];
type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

const ITEMS: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Home', icon: 'home' },
  grafik: { label: 'Grafik', icon: 'signal-cellular-3' },
  artikel: { label: 'Artikel', icon: 'book' },
  'data-anak': { label: 'Data Anak', icon: 'text-box' },
  profile: { label: 'Profile', icon: 'account' },
};

export default function BottomNavigation({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const sc = useScale();
  return (
    <View
      style={[
        styles.bar,
        { paddingBottom: Math.max(insets.bottom, 8), borderTopLeftRadius: sc(28), borderTopRightRadius: sc(28) },
      ]}
    >
      {state.routes.map((route, index) => {
        const item = ITEMS[route.name];
        if (!item) return null;
        const focused = state.index === index;
        const color = focused ? Colors.primary : '#9AA3B2';
        return (
          <Pressable
            key={route.key}
            style={styles.item}
            onPress={() => !focused && navigateToTab(route.key)}
            accessibilityRole="button"
            accessibilityLabel={item.label}
          >
            <View style={[styles.iconWrap, { width: sc(40), height: sc(40), borderRadius: sc(10) }, focused && styles.iconActive]}>
              <MaterialCommunityIcons name={item.icon} size={sc(26)} color={color} />
            </View>
            <Text style={[styles.label, { color, fontSize: sc(12) }]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingTop: 8,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -3 },
    elevation: 12,
  },
  item: { flex: 1, alignItems: 'center', gap: 2 },
  iconWrap: { alignItems: 'center', justifyContent: 'center' },
  iconActive: { backgroundColor: '#E6EFFF' },
  label: { fontWeight: '500' },
});
