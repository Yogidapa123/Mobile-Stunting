import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchBar({ value, onChangeText }: SearchBarProps) {
  const sc = useScale();
  return (
    <View style={[styles.container, { height: sc(54), borderRadius: sc(14), paddingHorizontal: sc(14) }]}>
      <Ionicons name="search" size={sc(24)} color="#9DB4E6" />
      <TextInput
        style={[styles.input, { fontSize: sc(16), marginLeft: sc(10) }]}
        placeholder="Search"
        placeholderTextColor="#9DB4E6"
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderColor: Colors.border,
    borderWidth: 1.5,
  },
  input: { flex: 1, color: Colors.navy, padding: 0 },
});
