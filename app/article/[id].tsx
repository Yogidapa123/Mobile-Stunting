import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { getArticleById } from '@/services/articleStore';
import { useScale } from '@/hooks/useScale';

const SERIF = Platform.select({ ios: 'Georgia', default: 'serif' });

export default function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sc = useScale();
  const [saved, setSaved] = useState(false);
  const article = getArticleById(String(id));

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/artikel'));

  if (!article) {
    return (
      <View style={[styles.root, { paddingTop: insets.top + 20, alignItems: 'center' }]}>
        <Text style={{ color: Colors.navy }}>Artikel tidak ditemukan</Text>
        <Pressable onPress={goBack} style={{ marginTop: 16 }}>
          <Text style={{ color: Colors.primary, fontWeight: '700' }}>Kembali</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: sc(20) }}>
        <View style={{ marginTop: insets.top + sc(20), marginHorizontal: sc(40) }}>
          <Image
            source={article.headerImage}
            contentFit="cover"
            style={{ width: '100%', height: sc(166), borderWidth: 1, borderColor: '#111' }}
          />
          <Pressable
            accessibilityLabel="Kembali"
            onPress={goBack}
            style={[styles.iconBtn, { left: sc(6), top: sc(6), width: sc(36), height: sc(36), borderRadius: sc(10) }]}
          >
            <Ionicons name="chevron-back" size={sc(22)} color={Colors.primary} />
          </Pressable>
          <Pressable
            accessibilityLabel="Simpan artikel"
            onPress={() => setSaved((v) => !v)}
            style={[styles.iconBtn, { right: sc(6), top: sc(6), width: sc(36), height: sc(36), borderRadius: sc(10) }]}
          >
            <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={sc(22)} color={Colors.primary} />
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: sc(25), marginTop: sc(28) }}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, { fontSize: sc(32), lineHeight: sc(44), paddingHorizontal: sc(6) }]}>
              {article.detailTitle}
            </Text>
            <Pressable
              accessibilityLabel="Bagikan"
              onPress={() => Share.share({ message: `${article.shortTitle} - E-Posyandu Mawar` })}
              style={{ padding: sc(8) }}
            >
              <Ionicons name="share-social-outline" size={sc(26)} color="#222" />
            </Pressable>
          </View>

          <View style={[styles.meta, { marginTop: sc(18), paddingLeft: sc(6) }]}>
            <Text style={[styles.metaText, { fontSize: sc(14) }]}>{article.author}</Text>
            <View style={styles.sep} />
            <Text style={[styles.metaText, { fontSize: sc(14) }]}>{article.date}</Text>
          </View>

          <View style={{ marginTop: sc(14), paddingHorizontal: sc(6) }}>
            {article.body.map((p, i) => (
              <Text key={i} style={[styles.body, { fontSize: sc(17), lineHeight: sc(32) }]}>
                {p}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, sc(12)), paddingTop: sc(28) }]}>
        <View style={[styles.hot, { paddingHorizontal: sc(12), paddingVertical: sc(14) }]}>
          <View style={{ flex: 1 }}>
            <View style={styles.tag}>
              <Text style={[styles.tagText, { fontSize: sc(13) }]}>Hot News</Text>
            </View>
            <Text style={[styles.hotText, { fontSize: sc(12), marginTop: sc(10) }]}>
              {article.hotText}
            </Text>
          </View>
          <Pressable
            accessibilityLabel="Baca Sekarang"
            onPress={() => router.replace({ pathname: '/article/[id]', params: { id: article.hotNewsId } })}
            style={{ alignItems: 'center' }}
          >
            <View style={[styles.play, { width: sc(30), height: sc(30), borderRadius: sc(15) }]}>
              <Ionicons name="play" size={sc(14)} color="#7A2A58" />
            </View>
            <Text style={[styles.hotText, { fontSize: sc(11), marginTop: sc(8) }]}>Baca Sekarang</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  iconBtn: {
    position: 'absolute',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { flex: 1, color: '#2B2B2B', fontFamily: SERIF },
  meta: { flexDirection: 'row', alignItems: 'center' },
  metaText: { color: '#8C8C8C', fontFamily: SERIF },
  sep: { width: 1, height: 16, backgroundColor: '#D5D5D5', marginHorizontal: 12 },
  body: { color: '#111', fontFamily: SERIF, marginBottom: 6 },
  footer: { backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: '#D8D8D8', paddingHorizontal: 24 },
  hot: { backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tag: { alignSelf: 'flex-start', backgroundColor: '#2E8B57', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 2 },
  tagText: { color: Colors.white, fontFamily: SERIF },
  hotText: { color: Colors.white, fontFamily: SERIF },
  play: { backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
});

