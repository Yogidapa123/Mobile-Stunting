import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import AuthInput from '@/components/AuthInput';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors } from '@/constants/Colors';
import { updateProfile, useAuth } from '@/services/auth';

export default function PersonalInfoScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [birthDate, setBirthDate] = useState(user?.birthDate ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/profile'));

  const save = async () => {
    if (!name.trim()) {
      Alert.alert('Data belum lengkap', 'Nama tidak boleh kosong.');
      return;
    }
    await updateProfile({ name: name.trim(), birthDate: birthDate.trim(), phone: phone.trim() });
    Alert.alert('Tersimpan', 'Informasi pribadi berhasil diperbarui.', [{ text: 'OK', onPress: goBack }]);
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="Personal Information" onBack={goBack} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 28 }}>
        <AuthInput label="Full Name" value={name} onChangeText={setName} autoCapitalize="words" />
        <AuthInput label="Email" value={user?.email ?? ''} onChangeText={() => {}} editable={false} />
        <AuthInput label="Birth of date" value={birthDate} onChangeText={setBirthDate} placeholder="DD/MM/YYYY" keyboardType="numbers-and-punctuation" />
        <AuthInput label="Phone Number" value={phone} onChangeText={setPhone} placeholder="+62..." keyboardType="phone-pad" />
        <Pressable accessibilityRole="button" onPress={save} style={styles.btn}>
          <Text style={styles.btnText}>Simpan</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  btn: { height: 54, borderRadius: 12, backgroundColor: '#2F6BE8', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
