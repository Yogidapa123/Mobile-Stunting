import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import ChildSummary from '@/components/ChildSummary';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { useChildren } from '@/services/childStore';

export default function GrafikListScreen() {
  const router = useRouter();
  const sc = useScale();
  const children = useChildren();

  return (
    <View style={styles.root}>
      <ScreenHeader title="Grafik Pertumbuhan" onBack={() => router.navigate('/')} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: sc(32), paddingTop: sc(10), paddingBottom: sc(40) }}
      >
        <Text style={[styles.hint, { fontSize: sc(14), marginBottom: sc(14) }]}>Pilih anak untuk melihat grafik pertumbuhan</Text>
        {children.map((c) => (
          <ChildSummary
            key={c.id}
            child={c}
            style={{ marginBottom: sc(22) }}
            onPress={() => router.push({ pathname: '/grafik/[id]', params: { id: c.id } })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  hint: { color: Colors.muted },
});
