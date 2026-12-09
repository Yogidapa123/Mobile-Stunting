import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { getChildById } from '@/services/childStore';

function Row({ label, value }: { label: string; value?: string }) {
  const sc = useScale();
  return (
    <View style={{ marginBottom: sc(6) }}>
      <Text style={[styles.label, { fontSize: sc(15) }]}>{label}</Text>
      <Text style={[styles.value, { fontSize: sc(19), paddingHorizontal: sc(19), paddingVertical: sc(14) }]}>
        {value && value.length > 0 ? value : '-'}
      </Text>
    </View>
  );
}

export default function ChildProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sc = useScale();
  const child = getChildById(String(id));
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/data-anak'));

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + sc(16), paddingBottom: sc(18) }]}>
        <Pressable
          accessibilityLabel="Kembali"
          onPress={goBack}
          style={[styles.back, { width: sc(36), height: sc(36), borderRadius: sc(10), left: sc(32), top: insets.top + sc(14) }]}
        >
          <Ionicons name="chevron-back" size={sc(22)} color={Colors.primary} />
        </Pressable>
        <Text style={[styles.headerTitle, { fontSize: sc(18) }]}>Profil Data Anak</Text>
      </View>

      {!child ? (
        <Text style={{ textAlign: 'center', color: Colors.muted, marginTop: 30 }}>Data anak tidak ditemukan</Text>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: sc(32), paddingBottom: sc(40) }}>
          <View style={[styles.card, { borderRadius: sc(16), padding: sc(18) }]}>
            {child.photo ? (
              <Image source={child.photo} contentFit="cover" style={{ width: sc(94), height: sc(94), borderRadius: sc(18) }} />
            ) : (
              <View style={[styles.noPhoto, { width: sc(94), height: sc(94), borderRadius: sc(18) }]}>
                <MaterialCommunityIcons name="baby-face-outline" size={sc(48)} color={Colors.primary} />
              </View>
            )}
            <View style={{ marginLeft: sc(12), flex: 1 }}>
              <Text style={[styles.name, { fontSize: sc(18) }]}>{child.name}</Text>
              <Text style={[styles.age, { fontSize: sc(14) }]}>{child.ageLabel}</Text>
              <View style={[styles.parentRow, { marginTop: sc(4) }]}>
                <View style={[styles.parentIcon, { width: sc(34), height: sc(34), borderRadius: sc(10) }]}>
                  <MaterialCommunityIcons name="paw" size={sc(22)} color="#1747D4" />
                </View>
                <View style={{ marginLeft: sc(8) }}>
                  <Text style={[styles.parentLabel, { fontSize: sc(14) }]}>Orang Tua</Text>
                  <Text style={[styles.parentName, { fontSize: sc(14) }]}>{child.parent}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.card, styles.details, { borderRadius: sc(16), padding: sc(18), marginTop: sc(18) }]}>
            <Row label="Tanggal Lahir" value={child.birthDate} />
            <Row label="Jenis Kelamin" value={child.gender} />
            <Row label="Usia" value={child.ageLabel} />
            <Row label="Berat Badan dan Tinggi Badan" value={child.weightHeight} />
            <Row label="Kendala dan Penyebab" value={child.notes} />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  header: { alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontWeight: '700', color: Colors.navy },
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  details: { flexDirection: 'column', alignItems: 'stretch' },
  noPhoto: { backgroundColor: Colors.cardBlue, alignItems: 'center', justifyContent: 'center' },
  name: { fontWeight: '700', color: Colors.navy },
  age: { color: Colors.navy, marginTop: 2 },
  parentRow: { flexDirection: 'row', alignItems: 'center' },
  parentIcon: { backgroundColor: '#EEF3FF', alignItems: 'center', justifyContent: 'center' },
  parentLabel: { color: Colors.navy, fontWeight: '300' },
  parentName: { color: Colors.navy, fontWeight: '700' },
  label: { color: '#111' },
  value: { color: '#111', borderBottomWidth: 1, borderBottomColor: '#E1E4EC' },
});
