import React, { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { deleteChild, useChildren } from '@/services/childStore';
import { Child } from '@/types';
import { classify, getMeasurements, isFemale, valueOf, zScore } from '@/utils/growth';

type Filter = 'Semua' | 'Stunting' | 'Resiko' | 'Normal';
const FILTERS: Filter[] = ['Semua', 'Stunting', 'Resiko', 'Normal'];

interface Row {
  child: Child;
  age: string;
  hw: string;
  status: Filter | '-';
  color: string;
}

function toRow(child: Child): Row {
  const list = [...getMeasurements(child)].sort((a, b) => a.ageMonths - b.ageMonths);
  const latest = list[list.length - 1];
  if (!latest) return { child, age: child.ageLabel, hw: child.weightHeight ?? '-', status: '-', color: '#555' };
  const st = classify('tb', zScore('tb', isFemale(child), latest.ageMonths, valueOf(latest, 'tb')));
  const status: Filter = st.level === 'normal' || st.level === 'over' ? 'Normal' : st.level === 'risk' ? 'Resiko' : 'Stunting';
  const color = status === 'Stunting' ? '#E00000' : status === 'Resiko' ? '#F5B800' : '#111';
  return { child, age: child.ageLabel, hw: `${latest.heightCm} Cm & ${latest.weightKg} Kg`, status, color };
}

export default function LaporanScreen() {
  const router = useRouter();
  const sc = useScale();
  const children = useChildren();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('Semua');
  const [showFilter, setShowFilter] = useState(false);
  const [toDelete, setToDelete] = useState<Row | null>(null);

  const rows = useMemo(
    () =>
      children
        .map(toRow)
        .filter((r) => r.child.name.toLowerCase().includes(query.trim().toLowerCase()))
        .filter((r) => filter === 'Semua' || r.status === filter),
    [children, query, filter],
  );

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/profile'));

  const download = async () => {
    const csv = ['Nama,Usia,Tinggi & Berat,Status', ...rows.map((r) => `${r.child.name},${r.child.ageLabel},${r.hw},${r.status}`)].join('\n');
    try {
      await Share.share({ title: 'Data & Laporan Anak', message: csv });
    } catch {
      Alert.alert('Gagal', 'Laporan tidak dapat dibagikan.');
    }
  };

  const fs = sc(11);

  return (
    <View style={styles.root}>
      <ScreenHeader title="Data & Laporan" onBack={goBack} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: sc(10), paddingBottom: sc(40) }}>
        <View style={[styles.searchRow, { marginHorizontal: sc(10), marginTop: sc(10) }]}>
          <View style={[styles.search, { height: sc(44), borderRadius: sc(8), paddingHorizontal: sc(12) }]}>
            <Ionicons name="search" size={sc(18)} color="#9DB4E6" />
            <TextInput value={query} onChangeText={setQuery} placeholder="Search" placeholderTextColor="#9DB4E6" style={[styles.searchInput, { fontSize: sc(14) }]} />
          </View>
          <Pressable
            accessibilityLabel="Filter status"
            onPress={() => setShowFilter((s) => !s)}
            style={[styles.filterBtn, { width: sc(30), height: sc(44), borderRadius: sc(6), marginLeft: sc(10) }]}
          >
            <MaterialCommunityIcons name="chevron-double-down" size={sc(20)} color="#1747D4" />
          </Pressable>
        </View>
        {showFilter && (
          <View style={[styles.filters, { marginHorizontal: sc(10), marginTop: sc(8) }]}>
            {FILTERS.map((f) => (
              <Pressable key={f} onPress={() => setFilter(f)} style={[styles.chip, filter === f && styles.chipOn]}>
                <Text style={{ color: filter === f ? '#fff' : '#1747D4', fontSize: sc(12), fontWeight: '600' }}>{f}</Text>
              </Pressable>
            ))}
          </View>
        )}

        <View style={{ marginTop: sc(26), paddingHorizontal: sc(6) }}>
          <View style={styles.tr}>
            {['Nama', 'Usia', 'Tinggi & Berat', 'Status', 'Aksi'].map((h, i) => (
              <Text key={h} style={[styles.th, { fontSize: sc(12), flex: [1.1, 1, 1.5, 1, 0.9][i] }]}>{h}</Text>
            ))}
          </View>
          {rows.length === 0 && <Text style={styles.empty}>Data tidak ditemukan</Text>}
          {rows.map((r) => (
            <View key={r.child.id} style={[styles.tr, { paddingVertical: sc(8) }]}>
              <Text style={[styles.td, { fontSize: fs, flex: 1.1 }]} numberOfLines={1}>{r.child.name.split(' ')[0]}</Text>
              <Text style={[styles.td, { fontSize: fs, flex: 1 }]}>{r.age}</Text>
              <Text style={[styles.td, { fontSize: fs, flex: 1.5 }]}>{r.hw}</Text>
              <Text style={[styles.td, { fontSize: fs, flex: 1, color: r.color, fontWeight: '500' }]}>{r.status}</Text>
              <View style={{ flex: 0.9, flexDirection: 'row', gap: sc(8) }}>
                <Pressable accessibilityLabel="Hapus" onPress={() => setToDelete(r)} style={[styles.act, { backgroundColor: '#E00000', width: sc(16), height: sc(16) }]}>
                  <Ionicons name="trash" size={sc(11)} color="#fff" />
                </Pressable>
                <Pressable
                  accessibilityLabel="Edit"
                  onPress={() => router.push({ pathname: '/child/edit', params: { id: r.child.id } })}
                  style={[styles.act, { backgroundColor: '#1747D4', width: sc(16), height: sc(16) }]}
                >
                  <Ionicons name="create" size={sc(11)} color="#fff" />
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={download}
          style={[styles.download, { alignSelf: 'center', marginTop: sc(36), width: sc(178), height: sc(40), borderRadius: sc(6) }]}
        >
          <Text style={{ color: '#1747D4', fontSize: sc(14), fontWeight: '600' }}>Unduh</Text>
        </Pressable>
      </ScrollView>

      <Modal visible={!!toDelete} transparent animationType="fade" onRequestClose={() => setToDelete(null)}>
        <View style={styles.backdrop}>
          <View style={[styles.dialog, { borderRadius: sc(20), padding: sc(24) }]}>
            <Text style={[styles.dTitle, { fontSize: sc(18) }]}>Anda yakin?</Text>
            <View style={[styles.dHead, { marginTop: sc(18) }]}>
              <Text style={[styles.dCell, { fontSize: sc(12) }]}>Nama</Text>
              <Text style={[styles.dCell, { fontSize: sc(12) }]}>status</Text>
            </View>
            <View style={[styles.dRow, { padding: sc(10) }]}>
              <Text style={[styles.dCell, { fontSize: sc(12) }]}>{toDelete?.child.name}</Text>
              <Text style={[styles.dCell, { fontSize: sc(12), color: toDelete?.color }]}>{toDelete?.status}</Text>
            </View>
            <View style={[styles.dBtns, { marginTop: sc(24) }]}>
              <Pressable onPress={() => setToDelete(null)} style={[styles.dBtn, { backgroundColor: '#D9D9D9' }]}>
                <Text style={{ fontSize: sc(15) }}>Batal</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  if (toDelete) deleteChild(toDelete.child.id);
                  setToDelete(null);
                }}
                style={[styles.dBtn, { backgroundColor: '#FF0000' }]}
              >
                <Text style={{ fontSize: sc(15), color: '#fff', fontWeight: '600' }}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  searchRow: { flexDirection: 'row', alignItems: 'center' },
  search: { flex: 1, flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#1747D4', backgroundColor: '#fff' },
  searchInput: { flex: 1, marginLeft: 8, color: Colors.navy, padding: 0 },
  filterBtn: { borderWidth: 1.5, borderColor: '#1747D4', alignItems: 'center', justifyContent: 'center' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: '#1747D4' },
  chipOn: { backgroundColor: '#1747D4' },
  tr: { flexDirection: 'row', alignItems: 'center' },
  th: { fontWeight: '600', color: '#000', paddingBottom: 8 },
  td: { color: '#111' },
  empty: { textAlign: 'center', color: Colors.muted, marginTop: 20 },
  act: { borderRadius: 3, alignItems: 'center', justifyContent: 'center' },
  download: { borderWidth: 1.5, borderColor: '#1747D4', alignItems: 'center', justifyContent: 'center' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center', padding: 28 },
  dialog: { width: '100%', backgroundColor: '#fff' },
  dTitle: { textAlign: 'center', fontWeight: '500', color: '#000' },
  dHead: { flexDirection: 'row', justifyContent: 'space-around' },
  dRow: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#F0F0F0', marginTop: 8 },
  dCell: { color: '#000', flex: 1, textAlign: 'center' },
  dBtns: { flexDirection: 'row', justifyContent: 'space-around' },
  dBtn: { paddingHorizontal: 26, paddingVertical: 8, borderRadius: 12 },
});
