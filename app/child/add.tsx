import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { setDraft } from '@/services/childStore';

const GENDERS = ['Laki-laki', 'Perempuan'];

interface FieldProps {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'numeric';
}

function Field({ label, value, onChangeText, placeholder, multiline, keyboardType }: FieldProps) {
  const sc = useScale();
  return (
    <View style={{ marginBottom: sc(14) }}>
      <Text style={[styles.label, { fontSize: sc(15) }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#B5BBC9"
        multiline={multiline}
        keyboardType={keyboardType}
        style={[styles.input, { fontSize: sc(19), paddingHorizontal: sc(19), paddingVertical: sc(10), minHeight: sc(52) }]}
      />
    </View>
  );
}

export default function AddChildScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sc = useScale();
  const [name, setName] = useState('');
  const [parent, setParent] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState(GENDERS[0]);
  const [age, setAge] = useState('');
  const [weightHeight, setWeightHeight] = useState('');
  const [notes, setNotes] = useState('');

  const submit = () => {
    if (!name.trim()) {
      Alert.alert('Data belum lengkap', 'Nama anak wajib diisi.');
      return;
    }
    setDraft({
      name: name.trim(),
      ageLabel: age.trim() || '-',
      parent: parent.trim() || '-',
      birthDate: birthDate.trim(),
      gender,
      weightHeight: weightHeight.trim(),
      notes: notes.trim(),
    });
    router.push('/child/photo');
  };

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/data-anak'));

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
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

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: sc(32), paddingTop: sc(24), paddingBottom: sc(40) }}
      >
        <Field label="Nama" value={name} onChangeText={setName} placeholder="Nama anak" />
        <Field label="Nama Orang Tua" value={parent} onChangeText={setParent} placeholder="Nama orang tua" />
        <Field label="Tanggal Lahir" value={birthDate} onChangeText={setBirthDate} placeholder="17 April 2026" />

        <View style={{ marginBottom: sc(14) }}>
          <Text style={[styles.label, { fontSize: sc(15) }]}>Jenis Kelamin</Text>
          <View style={styles.genderRow}>
            {GENDERS.map((g) => {
              const active = g === gender;
              return (
                <Pressable
                  key={g}
                  accessibilityRole="button"
                  onPress={() => setGender(g)}
                  style={[styles.genderBtn, { marginRight: sc(10), paddingVertical: sc(10), paddingHorizontal: sc(18), borderRadius: sc(10) }, active && styles.genderActive]}
                >
                  <Text style={{ fontSize: sc(16), color: active ? Colors.white : Colors.navy }}>{g}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Field label="Usia" value={age} onChangeText={setAge} placeholder="2 Bulan" />
        <Field label="Berat Badan dan Tinggi Badan" value={weightHeight} onChangeText={setWeightHeight} placeholder="5 Kg dan 50 Cm" />
        <Field label="Kendala dan Penyebab" value={notes} onChangeText={setNotes} placeholder="Tuliskan kendala" multiline />

        <Pressable
          accessibilityRole="button"
          onPress={submit}
          style={({ pressed }) => [styles.submit, { marginTop: sc(24), paddingVertical: sc(12), paddingHorizontal: sc(28), borderRadius: sc(14), opacity: pressed ? 0.85 : 1 }]}
        >
          <Text style={[styles.submitText, { fontSize: sc(18) }]}>Selanjutnya</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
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
  label: { color: '#111' },
  input: { color: '#111', borderBottomWidth: 1, borderBottomColor: '#E1E4EC' },
  genderRow: { flexDirection: 'row', marginTop: 10 },
  genderBtn: { backgroundColor: '#EEF3FF' },
  genderActive: { backgroundColor: '#1747D4' },
  submit: {
    alignSelf: 'center',
    backgroundColor: '#1747D4',
    shadowColor: '#1747D4',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  submitText: { color: Colors.white, fontWeight: '700' },
});
