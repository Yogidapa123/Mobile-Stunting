import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import AuthInput from '@/components/AuthInput';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { resetPassword, useAuth } from '@/services/auth';

/** Used both for "Forgot Password" (logged out) and "Reset Password" (logged in). */
export default function ResetPasswordScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [email, setEmail] = useState(user?.email ?? '');
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace(user ? '/profile' : '/login'));

  const submit = async () => {
    if (!email.trim() || !next || (user && !current)) {
      Alert.alert('Data belum lengkap', 'Lengkapi semua isian.');
      return;
    }
    if (next.length < 6) {
      Alert.alert('Password terlalu pendek', 'Password baru minimal 6 karakter.');
      return;
    }
    if (next !== confirm) {
      Alert.alert('Password tidak sama', 'Konfirmasi password harus sama dengan password baru.');
      return;
    }
    setBusy(true);
    const res = await resetPassword(email, next, user ? current : undefined);
    setBusy(false);
    if (!res.ok) {
      Alert.alert('Gagal', res.error);
      return;
    }
    Alert.alert('Berhasil', 'Password berhasil diubah.', [{ text: 'OK', onPress: goBack }]);
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="Reset Password" onBack={goBack} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 28 }}>
        <AuthInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" editable={!user} />
        {user && <AuthInput label="Password Lama" value={current} onChangeText={setCurrent} secure />}
        <AuthInput label="Password Baru" value={next} onChangeText={setNext} secure />
        <AuthInput label="Konfirmasi Password Baru" value={confirm} onChangeText={setConfirm} secure />
        {!user && (
          <Text style={styles.note}>
            Verifikasi lewat email akan tersedia setelah backend tersambung. Saat ini password diganti langsung di perangkat ini.
          </Text>
        )}
        <Pressable accessibilityRole="button" onPress={submit} disabled={busy} style={[styles.btn, { opacity: busy ? 0.7 : 1 }]}>
          <Text style={styles.btnText}>{busy ? 'Memproses...' : 'Simpan Password'}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  note: { color: Colors.muted, fontSize: 12, marginBottom: 14 },
  btn: { height: 54, borderRadius: 12, backgroundColor: '#2F6BE8', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
