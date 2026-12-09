import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ChildSummary from '@/components/ChildSummary';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { useChildren } from '@/services/childStore';
import { Mode, classify, fmtZ, getMeasurements, isFemale, valueOf, zScore } from '@/utils/growth';

function fmtAge(m: number): string {
  return m < 1 ? 'Baru lahir' : `${Math.round(m)} Bulan`;
}

export default function GrowthHistoryScreen() {
  const { id, mode: modeParam } = useLocalSearchParams<{ id: string; mode?: string }>();
  const router = useRouter();
  const sc = useScale();
  const child = useChildren().find((c) => c.id === String(id));
  const mode: Mode = modeParam === 'bb' ? 'bb' : 'tb';
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/grafik'));
  const rows = child ? [...getMeasurements(child)].sort((a, b) => a.ageMonths - b.ageMonths) : [];

  return (
    <View style={styles.root}>
      <ScreenHeader title="Grafik Pertumbuhan" onBack={goBack} />
      {!child ? (
        <Text style={styles.empty}>Data anak tidak ditemukan</Text>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: sc(32), paddingBottom: sc(40) }}>
          <ChildSummary child={child} />

          <Text style={[styles.title, { fontSize: sc(15), marginTop: sc(22), marginBottom: sc(10) }]}>Riwayat Pengukuran</Text>

          <View style={[styles.row, styles.head]}>
            {['Tanggal', 'Usia', 'Tinggi & Berat', 'Skor'].map((h, i) => (
              <Text key={h} style={[styles.cell, styles.headText, { fontSize: sc(12), flex: i === 2 ? 1.5 : 1 }]}>{h}</Text>
            ))}
          </View>
          {rows.length === 0 && <Text style={styles.empty}>Belum ada data pengukuran.</Text>}
          {rows.map((r, i) => {
            const z = zScore(mode, isFemale(child), r.ageMonths, valueOf(r, mode));
            const st = classify(mode, z);
            return (
              <View key={i} style={[styles.row, { paddingVertical: sc(10) }]}>
                <Text style={[styles.cell, { fontSize: sc(12), flex: 1 }]}>{r.date}</Text>
                <Text style={[styles.cell, { fontSize: sc(12), flex: 1 }]}>{fmtAge(r.ageMonths)}</Text>
                <Text style={[styles.cell, { fontSize: sc(12), flex: 1.5 }]}>{r.heightCm} cm / {r.weightKg} kg</Text>
                <Text style={[styles.cell, { fontSize: sc(12), flex: 1, color: st.level === 'normal' ? '#2E9E5B' : st.color, fontWeight: '700' }]}>
                  {fmtZ(z)}
                </Text>
              </View>
            );
          })}
          <Text style={[styles.note, { fontSize: sc(11), marginTop: sc(10) }]}>
            Skor = Z-Score {mode === 'tb' ? 'tinggi badan' : 'berat badan'} menurut usia (perkiraan standar WHO).
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate({ pathname: '/grafik/[id]', params: { id: child.id, mode } })}
            style={[styles.cta, { marginTop: sc(22), height: sc(46), borderRadius: sc(12) }]}
          >
            <Text style={{ color: Colors.white, fontWeight: '700', fontSize: sc(15) }}>Grafik Selengkapnya</Text>
          </Pressable>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  empty: { textAlign: 'center', color: Colors.muted, marginTop: 20 },
  title: { fontWeight: '800', color: '#111' },
  row: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  head: { borderBottomColor: '#111', borderBottomWidth: 1.5, paddingBottom: 6 },
  headText: { fontWeight: '800', color: '#111' },
  cell: { color: '#111' },
  note: { color: Colors.muted },
  cta: { backgroundColor: '#1747D4', alignItems: 'center', justifyContent: 'center' },
});
