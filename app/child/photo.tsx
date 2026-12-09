import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { addChild, getDraft, setDraft } from '@/services/childStore';

export default function ChildPhotoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sc = useScale();
  const [uri, setUri] = useState<string | null>(null);

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Izin kamera ditolak', 'Aktifkan izin kamera di pengaturan untuk mengambil foto anak.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) setUri(result.assets[0].uri);
  };

  const save = () => {
    const draft = getDraft();
    if (!draft || !uri) return;
    addChild({ ...draft, photo: { uri } });
    setDraft(null);
    router.navigate('/data-anak');
  };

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
        <Text style={[styles.headerTitle, { fontSize: sc(18) }]}>Tambah Data Anak</Text>
      </View>

      <View style={{ paddingHorizontal: sc(35), marginTop: sc(60) }}>
        <Pressable
          accessibilityLabel="Ambil foto"
          onPress={takePhoto}
          style={[styles.preview, { height: sc(402) }]}
        >
          {uri ? (
            <Image source={{ uri }} contentFit="cover" style={StyleSheet.absoluteFill} />
          ) : (
            <Ionicons name="camera-outline" size={sc(56)} color="#B5B5B5" />
          )}
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={uri ? save : takePhoto}
          style={({ pressed }) => [styles.btn, { marginTop: sc(16), height: sc(86), borderRadius: sc(14), opacity: pressed ? 0.85 : 1 }]}
        >
          <Text style={[styles.btnText, { fontSize: sc(18) }]}>{uri ? 'Simpan' : 'Upload Image'}</Text>
        </Pressable>

        {uri && (
          <Pressable onPress={takePhoto} style={{ alignSelf: 'center', marginTop: sc(18) }}>
            <Text style={{ color: Colors.primary, fontSize: sc(16), fontWeight: '600' }}>Ulangi Foto</Text>
          </Pressable>
        )}
      </View>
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
  preview: {
    backgroundColor: '#F1F1F1',
    borderWidth: 2,
    borderColor: '#C2C2C2',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  btn: { backgroundColor: '#1747D4', alignItems: 'center', justifyContent: 'center' },
  btnText: { color: Colors.white, fontWeight: '700' },
});
