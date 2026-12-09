import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ChildSummary from '@/components/ChildSummary';
import { StatusFigure } from '@/components/Illustrations';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { useChildren } from '@/services/childStore';
import { Mode, classify, describe, fmtZ, getMeasurements, isFemale, recommendations, valueOf, zScore } from '@/utils/growth';

export default function GrowthStatusScreen() {
  const { id, mode: modeParam } = useLocalSearchParams<{ id: string; mode?: string }>();
  const router = useRouter();
  const sc = useScale();
  const child = useChildren().find((c) => c.id === String(id));
  const mode: Mode = modeParam === 'bb' ? 'bb' : 'tb';
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/grafik'));

  const list = child ? [...getMeasurements(child)].sort((a, b) => a.ageMonths - b.ageMonths) : [];
  const latest = list[list.length - 1];

  if (!child || !latest) {
    return (
      <View style={styles.root}>
        <ScreenHeader title="Grafik Pertumbuhan" onBack={goBack} />
        <Text style={styles.empty}>Belum ada data pengukuran.</Text>
      </View>
    );
  }

  const z = zScore(mode, isFemale(child), latest.ageMonths, valueOf(latest, mode));
  const status = classify(mode, z);
  const recs = recommendations(mode, status.level);

  return (
    <View style={styles.root}>
      <ScreenHeader title="Grafik Pertumbuhan" onBack={goBack} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: sc(32), paddingBottom: sc(40) }}>
        <ChildSummary child={child} />

        <View style={[styles.statusCard, { marginTop: sc(18), padding: sc(16) }]}>
          <Text style={[styles.title, { fontSize: sc(16) }]}>Status</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, paddingRight: sc(8) }}>
              <Text style={{ fontSize: sc(22), fontWeight: '900', color: status.color, marginTop: sc(10) }}>{status.label}</Text>
              <Text style={[styles.desc, { fontSize: sc(13), marginTop: sc(8) }]}>
                {describe(mode, status)} (Z-Score {fmtZ(z)} SD)
              </Text>
            </View>
            <StatusFigure width={sc(100)} height={sc(136)} color={status.color} />
          </View>
        </View>

        <Text style={[styles.title, { fontSize: sc(16), marginTop: sc(20), marginBottom: sc(10) }]}>Rekomendasi</Text>
        {recs.map((r) => (
          <View key={r} style={[styles.rec, { padding: sc(10), marginBottom: sc(10) }]}>
            <View style={[styles.check, { width: sc(24), height: sc(24), borderRadius: sc(12) }]}>
              <Ionicons name="checkmark" size={sc(16)} color={Colors.white} />
            </View>
            <Text style={[styles.recText, { fontSize: sc(14), marginLeft: sc(10) }]}>{r}</Text>
          </View>
        ))}

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/grafik/riwayat', params: { id: child.id, mode } })}
          style={[styles.cta, { marginTop: sc(14), height: sc(46), borderRadius: sc(12) }]}
        >
          <Text style={{ color: Colors.white, fontWeight: '700', fontSize: sc(15) }}>Riwayat Pengukuran</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  empty: { textAlign: 'center', color: Colors.muted, marginTop: 30 },
  title: { fontWeight: '800', color: '#111' },
  statusCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD',
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  desc: { color: '#555' },
  rec: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E1E1E6',
    shadowColor: Colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  check: { backgroundColor: '#3CB371', alignItems: 'center', justifyContent: 'center' },
  recText: { flex: 1, color: '#111', fontWeight: '500' },
  cta: { backgroundColor: '#1747D4', alignItems: 'center', justifyContent: 'center' },
});
