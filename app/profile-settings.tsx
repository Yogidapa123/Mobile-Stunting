import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { updateProfile, useAuth } from '@/services/auth';

export default function ProfileSettingsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [notif, setNotif] = React.useState(true);
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/profile'));

  const pick = async (fromCamera: boolean) => {
    const perm = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Izin ditolak', 'Aktifkan izin di pengaturan perangkat.');
      return;
    }
    const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.7 };
    const res = fromCamera ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    if (!res.canceled) await updateProfile({ photo: res.assets[0].uri });
  };

  const changePhoto = () =>
    Alert.alert('Foto Profil', 'Pilih sumber foto', [
      { text: 'Kamera', onPress: () => pick(true) },
      { text: 'Galeri', onPress: () => pick(false) },
      { text: 'Batal', style: 'cancel' },
    ]);

  return (
    <View style={styles.root}>
      <ScreenHeader title="Profile Settings" onBack={goBack} />
      <ScrollView contentContainerStyle={{ padding: 28 }}>
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          {user?.photo ? (
            <Image source={{ uri: user.photo }} style={styles.avatar} contentFit="cover" />
          ) : (
            <View style={[styles.avatar, styles.noPhoto]}>
              <Ionicons name="person" size={48} color={Colors.primary} />
            </View>
          )}
          <Pressable onPress={changePhoto} style={{ marginTop: 12 }}>
            <Text style={styles.link}>Ubah Foto Profil</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowText}>Notifikasi Pengingat Posyandu</Text>
          <Switch value={notif} onValueChange={setNotif} trackColor={{ true: Colors.primary }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  avatar: { width: 110, height: 110, borderRadius: 24 },
  noPhoto: { backgroundColor: Colors.cardBlue, alignItems: 'center', justifyContent: 'center' },
  link: { color: Colors.primary, fontWeight: '700', fontSize: 15 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 14,
    backgroundColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  rowText: { color: Colors.navy, fontSize: 15, flex: 1, paddingRight: 10 },
});
