import React from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { logout, useAuth } from '@/services/auth';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

function MenuRow({ icon, label, onPress, children }: { icon: IconName; label: string; onPress: () => void; children?: React.ReactNode }) {
  const sc = useScale();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.row, { borderRadius: sc(14), paddingHorizontal: sc(14), height: sc(60), marginBottom: sc(16) }]}
    >
      <View style={[styles.rowIcon, { width: sc(34), height: sc(34), borderRadius: sc(10) }]}>
        <MaterialCommunityIcons name={icon} size={sc(18)} color="#1747D4" />
      </View>
      <Text style={[styles.rowText, { fontSize: sc(14), marginLeft: sc(12) }]}>{label}</Text>
      {children ?? <Ionicons name="chevron-forward" size={sc(18)} color="#1747D4" />}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const sc = useScale();
  const { user } = useAuth();

  const confirmLogout = () => {
    if (Platform.OS === 'web') {
      void logout();
      return;
    }
    Alert.alert('Log Out', 'Anda yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => void logout() },
    ]);
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="Profile" onBack={() => router.navigate('/')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: sc(32), paddingTop: sc(6), paddingBottom: sc(40) }}>
        <View style={[styles.card, { borderRadius: sc(14), padding: sc(14), marginBottom: sc(26) }]}>
          {user?.photo ? (
            <Image source={{ uri: user.photo }} contentFit="cover" style={{ width: sc(80), height: sc(80), borderRadius: sc(16) }} />
          ) : (
            <View style={[styles.noPhoto, { width: sc(80), height: sc(80), borderRadius: sc(16) }]}>
              <Ionicons name="person" size={sc(40)} color={Colors.primary} />
            </View>
          )}
          <View style={{ flex: 1, marginLeft: sc(14) }}>
            <Text style={[styles.name, { fontSize: sc(15) }]} numberOfLines={1}>{user?.name}</Text>
            <View style={[styles.infoRow, { marginTop: sc(8) }]}>
              <Ionicons name="mail" size={sc(11)} color="#1747D4" />
              <Text style={[styles.info, { fontSize: sc(11) }]} numberOfLines={1}>{user?.email}</Text>
            </View>
            <View style={[styles.infoRow, { marginTop: sc(6) }]}>
              <Ionicons name="call" size={sc(11)} color="#1747D4" />
              <Text style={[styles.info, { fontSize: sc(11) }]}>{user?.phone || '-'}</Text>
            </View>
          </View>
          <Pressable accessibilityLabel="Ubah profil" onPress={() => router.push('/personal-info')} style={{ alignSelf: 'flex-start', padding: sc(4) }}>
            <Ionicons name="pencil" size={sc(18)} color="#1747D4" />
          </Pressable>
        </View>

        <MenuRow icon="book" label="Data Anak" onPress={() => router.push('/laporan')}>
          <View style={[styles.read, { paddingHorizontal: sc(14), height: sc(30), borderRadius: sc(15) }]}>
            <Text style={{ color: '#fff', fontSize: sc(12), fontWeight: '600' }}>Read ›</Text>
          </View>
        </MenuRow>
        <MenuRow icon="note-plus" label="Tambah Artikel" onPress={() => router.push('/article/add')} />
        <MenuRow icon="home-account" label="Personal Information" onPress={() => router.push('/personal-info')} />
        <MenuRow icon="cog" label="Profile Settings" onPress={() => router.push('/profile-settings')} />
        <MenuRow icon="lock" label="Reset Password" onPress={() => router.push('/reset-password')} />
        <MenuRow icon="logout" label="Log Out" onPress={confirmLogout}>
          <View />
        </MenuRow>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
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
  noPhoto: { backgroundColor: Colors.cardBlue, alignItems: 'center', justifyContent: 'center' },
  name: { fontWeight: '800', color: Colors.navy },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  info: { color: Colors.navy, flexShrink: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  rowIcon: { backgroundColor: '#EEF3FF', alignItems: 'center', justifyContent: 'center' },
  rowText: { flex: 1, color: Colors.navy },
  read: { backgroundColor: '#1747D4', alignItems: 'center', justifyContent: 'center' },
});
