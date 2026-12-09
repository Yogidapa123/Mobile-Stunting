import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';

interface ScreenProps {
  title: string;
  children?: React.ReactNode;
}

export default function Screen({ title, children }: ScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <ScrollView style={styles.body} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </View>
  );
}

export const screenStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  h: { fontSize: 16, fontWeight: '800', color: Colors.navy },
  p: { fontSize: 13, color: Colors.muted, marginTop: 4 },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.primary },
  header: { paddingHorizontal: 20, paddingBottom: 20 },
  title: { fontSize: 24, fontWeight: '900', color: Colors.white },
  body: { flex: 1, backgroundColor: '#F5F8FF', borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  content: { padding: 20, paddingBottom: 30 },
});
