import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { getChildById, updateChild } from '@/services/childStore';

function Field({ label, value, onChangeText, multiline }: { label: string; value: string; onChangeText: (t: string) => void; multiline?: boolean }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput value={value} onChangeText={onChangeText} multiline={multiline} style={styles.input} />
    </View>
  );
}

export default function EditChildScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const child = getChildById(String(id));
  const [name, setName] = useState(child?.name ?? '');
  const [parent, setParent] = useState(child?.parent ?? '');
  const [age, setAge] = useState(child?.ageLabel ?? '');
  const [weightHeight, setWeightHeight] = useState(child?.weightHeight ?? '');
  const [notes, setNotes] = useState(child?.notes ?? '');

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/laporan'));

  if (!child) {
    return (
      <View style={styles.root}>
        <ScreenHeader title="Edit Data Anak" onBack={goBack} />
        <Text style={{ textAlign: 'center', color: Colors.muted, marginTop: 30 }}>Data anak tidak ditemukan</Text>
      </View>
    );
  }

  const save = () => {
    if (!name.trim()) {
      Alert.alert('Data belum lengkap', 'Nama anak wajib diisi.');
      return;
    }
    updateChild(child.id, {
      name: name.trim(),
      parent: parent.trim() || '-',
      ageLabel: age.trim() || '-',
      weightHeight: weightHeight.trim(),
      notes: notes.trim(),
    });
    goBack();
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="Edit Data Anak" onBack={goBack} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 32, paddingBottom: 40 }}>
        <Field label="Nama" value={name} onChangeText={setName} />
        <Field label="Nama Orang Tua" value={parent} onChangeText={setParent} />
        <Field label="Usia" value={age} onChangeText={setAge} />
        <Field label="Berat Badan dan Tinggi Badan" value={weightHeight} onChangeText={setWeightHeight} />
        <Field label="Kendala dan Penyebab" value={notes} onChangeText={setNotes} multiline />
        <Pressable accessibilityRole="button" onPress={save} style={styles.btn}>
          <Text style={styles.btnText}>Simpan</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  label: { color: '#111', fontSize: 15 },
  input: { fontSize: 18, color: '#111', borderBottomWidth: 1, borderBottomColor: '#E1E4EC', paddingHorizontal: 12, paddingVertical: 10 },
  btn: { alignSelf: 'center', marginTop: 20, backgroundColor: '#1747D4', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 14 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
