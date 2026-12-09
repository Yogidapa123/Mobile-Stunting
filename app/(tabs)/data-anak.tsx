import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { useChildren } from '@/services/childStore';
import { Child } from '@/types';

function ChildCard({ child }: { child: Child }) {
  const sc = useScale();
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/child/[id]', params: { id: child.id } })}
      style={[styles.card, { borderRadius: sc(16), padding: sc(18), marginBottom: sc(34) }]}
    >
      {child.photo ? (
        <Image
          source={child.photo}
          contentFit="cover"
          style={{ width: sc(94), height: sc(94), borderRadius: sc(18) }}
        />
      ) : (
        <View style={[styles.noPhoto, { width: sc(94), height: sc(94), borderRadius: sc(18) }]}>
          <MaterialCommunityIcons name="baby-face-outline" size={sc(48)} color={Colors.primary} />
        </View>
      )}
      <View style={{ marginLeft: sc(12), flex: 1 }}>
        <Text style={[styles.name, { fontSize: sc(18) }]} numberOfLines={1}>{child.name}</Text>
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
    </Pressable>
  );
}

export default function DataAnakScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sc = useScale();
  const children = useChildren();

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + sc(16), paddingBottom: sc(18) }]}>
        <Pressable
          accessibilityLabel="Kembali"
          onPress={() => router.navigate('/')}
          style={[styles.back, { width: sc(36), height: sc(36), borderRadius: sc(10), left: sc(32), top: insets.top + sc(14) }]}
        >
          <Ionicons name="chevron-back" size={sc(22)} color={Colors.primary} />
        </Pressable>
        <Text style={[styles.headerTitle, { fontSize: sc(18) }]}>Data Anak</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: sc(32), paddingTop: sc(14), paddingBottom: sc(120) }}
      >
        {children.map((c) => (
          <ChildCard key={c.id} child={c} />
        ))}
      </ScrollView>

      <Pressable
        accessibilityLabel="Tambah data anak"
        onPress={() => router.push('/child/add')}
        style={[styles.fab, { width: sc(47), height: sc(47), borderRadius: sc(6), right: sc(30), bottom: sc(26) }]}
      >
        <Ionicons name="add" size={sc(32)} color={Colors.white} />
      </Pressable>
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
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  noPhoto: { backgroundColor: Colors.cardBlue, alignItems: 'center', justifyContent: 'center' },
  name: { fontWeight: '700', color: Colors.navy },
  age: { color: Colors.navy, marginTop: 2 },
  parentRow: { flexDirection: 'row', alignItems: 'center' },
  parentIcon: { backgroundColor: '#EEF3FF', alignItems: 'center', justifyContent: 'center' },
  parentLabel: { color: Colors.navy, fontWeight: '300' },
  parentName: { color: Colors.navy, fontWeight: '700' },
  fab: {
    position: 'absolute',
    backgroundColor: '#1747D4',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1747D4',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});

