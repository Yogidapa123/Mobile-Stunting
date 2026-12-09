import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { BannerArt } from './Illustrations';

/** Banner artwork + title. Children (search bar) are overlaid at the bottom. */
export default function HeaderBanner({ children }: { children?: React.ReactNode }) {
  const sc = useScale();
  const w = sc(402);
  const h = sc(258);
  return (
    <View style={[styles.banner, { width: w, height: h, borderRadius: sc(28), marginHorizontal: sc(28) }]}>
      <View style={StyleSheet.absoluteFill}>
        <BannerArt width={w} height={h} />
      </View>
      <Text style={[styles.title, { fontSize: sc(29), lineHeight: sc(36), marginTop: sc(60) }]}>E-POSYANDU</Text>
      <Text style={[styles.mawar, { fontSize: sc(40), lineHeight: sc(46) }]}>MAWAR</Text>
      <View style={[styles.search, { left: sc(19), right: sc(19), top: sc(179) }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { backgroundColor: '#E8F1FF', alignItems: 'center', overflow: 'hidden' },
  title: { fontWeight: '700', color: Colors.navy, letterSpacing: 0.5 },
  mawar: { fontWeight: '900', color: '#D92323', letterSpacing: 0.5 },
  search: { position: 'absolute' },
});
