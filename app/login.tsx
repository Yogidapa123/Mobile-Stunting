import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AuthInput from '@/components/AuthInput';
import { Colors } from '@/constants/Colors';
import { login } from '@/services/auth';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Data belum lengkap', 'Email dan password wajib diisi.');
      return;
    }
    setBusy(true);
    const res = await login(email, password, remember);
    setBusy(false);
    if (!res.ok) Alert.alert('Login gagal', res.error);
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.blue} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: insets.top + 60, paddingBottom: 40 }}>
        <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
        <Text style={styles.sub}>Enter your email and password to log in</Text>

        <View style={styles.card}>
          <Pressable
            accessibilityRole="button"
            style={styles.google}
            onPress={() => Alert.alert('Google', 'Login dengan Google akan tersedia setelah backend tersambung.')}
          >
            <Ionicons name="logo-google" size={20} color="#DB4437" />
            <Text style={styles.googleText}>Continue with Google</Text>
          </Pressable>

          <View style={styles.orRow}>
            <View style={styles.line} />
            <Text style={styles.or}>Or login with</Text>
            <View style={styles.line} />
          </View>

          <AuthInput value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
          <AuthInput value={password} onChangeText={setPassword} placeholder="Password" secure />

          <View style={styles.rememberRow}>
            <Pressable style={styles.remember} onPress={() => setRemember((r) => !r)} accessibilityRole="checkbox">
              <View style={[styles.box, remember && styles.boxOn]}>
                {remember && <Ionicons name="checkmark" size={14} color="#fff" />}
              </View>
              <Text style={styles.rememberText}>Remember me</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/reset-password')}>
              <Text style={styles.link}>Forgot Password ?</Text>
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={submit}
            disabled={busy}
            style={({ pressed }) => [styles.btn, { opacity: pressed || busy ? 0.8 : 1 }]}
          >
            <Text style={styles.btnText}>{busy ? 'Memproses...' : 'Log In'}</Text>
          </Pressable>

          <Text style={styles.footer}>
            Don&apos;t have an account?{' '}
            <Link href="/register" style={styles.link}>
              Sign Up
            </Link>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8F9FB' },
  blue: { position: 'absolute', top: 0, left: 0, right: 0, height: '60%', backgroundColor: Colors.primary },
  title: { color: '#EEF3FF', fontSize: 34, fontWeight: '800', textAlign: 'center', lineHeight: 42 },
  sub: { color: '#EEF3FF', fontSize: 14, textAlign: 'center', marginTop: 16, marginBottom: 56 },
  card: { backgroundColor: '#fff', marginHorizontal: 28, borderRadius: 6, padding: 28, elevation: 3 },
  google: {
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7EAF2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  googleText: { fontSize: 16, fontWeight: '600', color: '#111827' },
  orRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 22 },
  line: { flex: 1, height: 1, backgroundColor: '#ECEEF4' },
  or: { color: '#6B7280', fontSize: 13, marginHorizontal: 14 },
  rememberRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  remember: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  box: { width: 18, height: 18, borderRadius: 3, borderWidth: 1.5, borderColor: '#6B7280', alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  rememberText: { color: '#6B7280', fontSize: 14 },
  link: { color: '#3B6FE0', fontWeight: '700', fontSize: 14 },
  btn: { height: 56, borderRadius: 12, backgroundColor: '#2F6BE8', alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
  footer: { textAlign: 'center', color: '#6B7280', marginTop: 22, fontSize: 14 },
});
