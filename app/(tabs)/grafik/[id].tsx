import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ChildSummary from '@/components/ChildSummary';
import GrowthChart from '@/components/GrowthChart';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { useChildren } from '@/services/childStore';
import { Mode, classify, fmtZ, getMeasurements, isFemale, valueOf, zScore } from '@/utils/growth';

export default function GrowthChartScreen() {
  const { id, mode: modeParam } = useLocalSearchParams<{ id: string; mode?: string }>();
  const router = useRouter();
  const sc = useScale();
  const children = useChildren();
  const child = children.find((c) => c.id === String(id));
  const [mode, setMode] = useState<Mode>(modeParam === 'bb' ? 'bb' : 'tb');

  const measurements = useMemo(
    () => (child ? [...getMeasurements(child)].sort((a, b) => a.ageMonths - b.ageMonths) : []),
    [child],
  );

  const goBack = () => router.navigate('/grafik');

  if (!child) {
    return (
      <View style={styles.root}>
        <ScreenHeader title="Grafik Pertumbuhan" onBack={goBack} />
        <Text style={styles.empty}>Data anak tidak ditemukan</Text>
      </View>
    );
  }

  const female = isFemale(child);
  const latest = measurements[measurements.length - 1];
  const z = latest ? zScore(mode, female, latest.ageMonths, valueOf(latest, mode)) : 0;
  const status = classify(mode, z);
  const points = measurements.map((m) => ({ age: m.ageMonths, value: valueOf(m, mode) }));
  const chartW = sc(406);

  return (
    <View style={styles.root}>
      <ScreenHeader title="Grafik Pertumbuhan" onBack={goBack} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: sc(32), paddingBottom: sc(40) }}>
        <ChildSummary child={child} />

        <View style={[styles.tabs, { marginTop: sc(16), marginBottom: sc(14) }]}>
          {([
            ['tb', 'Tinggi Vs Usia'],
            ['bb', 'Berat Vs Usia'],
          ] as [Mode, string][]).map(([m, label]) => {
            const active = mode === m;
            return (
              <Pressable
                key={m}
                accessibilityRole="button"
                onPress={() => setMode(m)}
                style={[styles.tab, { height: sc(34), borderRadius: sc(4) }, active ? styles.tabActive : styles.tabIdle]}
              >
                <Text style={{ fontSize: sc(13), fontWeight: '700', color: active ? Colors.white : '#111' }}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        {measurements.length === 0 ? (
          <Text style={styles.empty}>Belum ada data pengukuran untuk anak ini.</Text>
        ) : (
          <>
            <View style={styles.chartBox}>
              <GrowthChart width={chartW - 2} height={sc(330)} mode={mode} female={female} points={points} />
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/grafik/status', params: { id: child.id, mode } })}
              style={[styles.analysis, { marginTop: sc(14), padding: sc(12), borderRadius: sc(6) }]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.aTitle, { fontSize: sc(11) }]}>DATA ANALISIS</Text>
                <Text style={[styles.aLine, { fontSize: sc(11) }]}>
                  Indikator: {mode === 'tb' ? 'TB/U (Tinggi Badan menurut Umur)' : 'BB/U (Berat Badan menurut Umur)'}
                </Text>
                <Text style={[styles.aLine, { fontSize: sc(11) }]}>
                  Pengukuran: {latest.heightCm} cm, {latest.weightKg} kg ({latest.ageMonths} bln)
                </Text>
                <Text style={[styles.aLine, { fontSize: sc(11) }]}>Z-Score (Median WHO)</Text>
                <Text style={[styles.z, { fontSize: sc(26), color: status.color }]}>
                  {fmtZ(z)} <Text style={{ fontSize: sc(12) }}>SD</Text>
                </Text>
              </View>
              <View style={[styles.statusBox, { backgroundColor: status.bg, borderColor: status.color, padding: sc(10), borderRadius: sc(6), width: sc(130) }]}>
                <Text style={[styles.sLabel, { fontSize: sc(9) }]}>STATUS</Text>
                <Text style={{ fontSize: sc(14), fontWeight: '900', color: status.color, textAlign: 'center' }}>{status.label}</Text>
                <Text style={{ fontSize: sc(9), color: Colors.muted }}>({status.note})</Text>
                <Ionicons
                  name={status.level === 'normal' ? 'happy-outline' : status.level === 'risk' ? 'alert-circle' : 'sad-outline'}
                  size={sc(24)}
                  color={status.color}
                  style={{ marginTop: sc(4) }}
                />
              </View>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/grafik/status', params: { id: child.id, mode } })}
              style={[styles.cta, { marginTop: sc(18), height: sc(46), borderRadius: sc(12) }]}
            >
              <Text style={{ color: Colors.white, fontWeight: '700', fontSize: sc(15) }}>Lihat Status & Rekomendasi</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  empty: { textAlign: 'center', color: Colors.muted, marginTop: 30 },
  tabs: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabActive: { backgroundColor: '#1747D4' },
  tabIdle: { backgroundColor: Colors.white, borderWidth: 1.5, borderColor: '#111' },
  chartBox: { borderWidth: 1, borderColor: '#DDD', backgroundColor: Colors.white },
  analysis: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E8E8EE',
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  aTitle: { fontWeight: '800', color: Colors.navy, marginBottom: 4 },
  aLine: { color: Colors.navy, marginTop: 1 },
  z: { fontWeight: '900', marginTop: 4 },
  statusBox: { alignItems: 'center', borderWidth: 1.5 },
  sLabel: { color: Colors.muted, fontWeight: '700', marginBottom: 2 },
  cta: { backgroundColor: '#1747D4', alignItems: 'center', justifyContent: 'center' },
});
