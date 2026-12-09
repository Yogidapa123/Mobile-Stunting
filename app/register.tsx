import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AuthInput from '@/components/AuthInput';
import { Colors } from '@/constants/Colors';
import { register } from '@/services/auth';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Data belum lengkap', 'Nama, email, dan password wajib diisi.');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      Alert.alert('Email tidak valid', 'Periksa kembali alamat email kamu.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password terlalu pendek', 'Password minimal 6 karakter.');
      return;
    }
    setBusy(true);
    const phoneFull = phone.trim() ? `+62${phone.trim().replace(/^0/, '')}` : '';
    const res = await register({ name, email, birthDate: birthDate.trim(), phone: phoneFull, password });
    setBusy(false);
    if (!res.ok) Alert.alert('Pendaftaran gagal', res.error);
  };

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/login'));

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.blue} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: insets.top + 50, paddingBottom: 40 }}>
        <View style={styles.card}>
          <Pressable onPress={goBack} accessibilityLabel="Kembali" hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </Pressable>
          <Text style={styles.title}>Sign up</Text>
          <Text style={styles.sub}>
            Already have an account?{' '}
            <Link href="/login" style={styles.link}>
              Login
            </Link>
          </Text>

          <AuthInput label="Full Name" value={name} onChangeText={setName} placeholder="Nama lengkap" autoCapitalize="words" />
          <AuthInput label="Email" value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
          <AuthInput
            label="Birth of date"
            value={birthDate}
            onChangeText={setBirthDate}
            placeholder="DD/MM/YYYY"
            keyboardType="numbers-and-punctuation"
            right={<Ionicons name="calendar-outline" size={20} color="#9AA3B2" />}
          />
          <AuthInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            placeholder="812345678"
            keyboardType="phone-pad"
            left={<Text style={styles.prefix}>+62</Text>}
          />
          <AuthInput label="Set Password" value={password} onChangeText={setPassword} placeholder="Minimal 6 karakter" secure />

          <Pressable
            accessibilityRole="button"
            onPress={submit}
            disabled={busy}
            style={({ pressed }) => [styles.btn, { opacity: pressed || busy ? 0.8 : 1 }]}
          >
            <Text style={styles.btnText}>{busy ? 'Memproses...' : 'Register'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  blue: { position: 'absolute', top: 0, left: 0, right: 0, height: '60%', backgroundColor: Colors.primary },
  card: { backgroundColor: '#fff', marginHorizontal: 32, borderRadius: 14, padding: 26, elevation: 3 },
  title: { fontSize: 36, fontWeight: '800', color: '#0F172A', marginTop: 24 },
  sub: { color: '#6B7280', fontSize: 14, marginTop: 14, marginBottom: 22 },
  link: { color: '#3B6FE0', fontWeight: '700' },
  prefix: { color: '#111827', fontSize: 15, marginRight: 10, paddingRight: 10, borderRightWidth: 1, borderRightColor: '#E7EAF2' },
  btn: { height: 56, borderRadius: 12, backgroundColor: '#2F6BE8', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
