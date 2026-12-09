import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { addArticle } from '@/services/articleStore';
import { useAuth } from '@/services/auth';

export default function AddArticleScreen() {
  const router = useRouter();
  const sc = useScale();
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/artikel'));

  const pick = async (fromCamera: boolean) => {
    const perm = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Izin ditolak', 'Aktifkan izin di pengaturan perangkat.');
      return;
    }
    const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], allowsEditing: true, aspect: [4, 3], quality: 0.7 };
    const res = fromCamera ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    if (!res.canceled) setImageUri(res.assets[0].uri);
  };

  const chooseImage = () =>
    Alert.alert('Gambar Artikel', 'Pilih sumber gambar', [
      { text: 'Kamera', onPress: () => pick(true) },
      { text: 'Galeri', onPress: () => pick(false) },
      { text: 'Batal', style: 'cancel' },
    ]);

  const publish = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Data belum lengkap', 'Judul dan isi artikel wajib diisi.');
      return;
    }
    if (!imageUri) {
      Alert.alert('Gambar belum dipilih', 'Tambahkan gambar untuk artikel.');
      return;
    }
    const a = addArticle({ title, description, content, imageUri, author: user?.name ?? 'Posyandu Mawar' });
    router.replace({ pathname: '/article/[id]', params: { id: a.id } });
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title="Tambah Artikel" onBack={goBack} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: sc(32), paddingBottom: sc(40) }}>
        <Pressable accessibilityLabel="Pilih gambar" onPress={chooseImage} style={[styles.image, { height: sc(190) }]}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} contentFit="cover" style={StyleSheet.absoluteFill} />
          ) : (
            <>
              <Ionicons name="image-outline" size={sc(44)} color="#B5B5B5" />
              <Text style={{ color: '#8F96A6', marginTop: 6 }}>Ketuk untuk menambahkan gambar</Text>
            </>
          )}
        </Pressable>

        <Text style={styles.label}>Judul Artikel</Text>
        <TextInput value={title} onChangeText={setTitle} placeholder="Judul artikel" placeholderTextColor="#B5BBC9" style={styles.input} />
        <Text style={styles.label}>Deskripsi Singkat</Text>
        <TextInput value={description} onChangeText={setDescription} placeholder="Ringkasan artikel" placeholderTextColor="#B5BBC9" style={styles.input} />
        <Text style={styles.label}>Isi Artikel</Text>
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="Tulis isi artikel..."
          placeholderTextColor="#B5BBC9"
          multiline
          textAlignVertical="top"
          style={[styles.input, { minHeight: sc(180) }]}
        />

        <Pressable accessibilityRole="button" onPress={publish} style={styles.btn}>
          <Text style={styles.btnText}>Terbitkan Artikel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  image: {
    backgroundColor: '#F1F1F1',
    borderWidth: 2,
    borderColor: '#C2C2C2',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 18,
  },
  label: { color: '#111', fontSize: 14, marginBottom: 4 },
  input: { fontSize: 16, color: '#111', borderBottomWidth: 1, borderBottomColor: '#E1E4EC', paddingHorizontal: 10, paddingVertical: 10, marginBottom: 14 },
  btn: { height: 52, borderRadius: 12, backgroundColor: '#1747D4', alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
