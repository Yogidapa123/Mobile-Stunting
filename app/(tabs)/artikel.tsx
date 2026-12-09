import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useArticles } from '@/services/articleStore';
import { useScale } from '@/hooks/useScale';
import { Article } from '@/types';

function ListItem({ article }: { article: Article }) {
  const router = useRouter();
  const sc = useScale();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/article/[id]', params: { id: article.id } })}
      style={({ pressed }) => [styles.card, { borderRadius: sc(16), padding: sc(18), marginBottom: sc(34), opacity: pressed ? 0.85 : 1 }]}
    >
      <View style={styles.row}>
        <View style={{ flex: 1, paddingRight: sc(10) }}>
          <View style={styles.author}>
            <View style={[styles.avatar, { width: sc(28), height: sc(28), borderRadius: sc(14), backgroundColor: article.avatarColor }]}>
              <Text style={[styles.avatarText, { fontSize: sc(12) }]}>{article.avatarText}</Text>
            </View>
            <Text style={[styles.authorName, { fontSize: sc(16), marginLeft: sc(8) }]}>{article.author}</Text>
          </View>
          <Text style={[styles.title, { fontSize: sc(21), lineHeight: sc(28), marginTop: sc(20) }]}>
            {article.shortTitle}
          </Text>
        </View>
        <Image
          source={article.listImage}
          contentFit="cover"
          style={{ width: sc(117), height: sc(117), borderRadius: sc(10) }}
        />
      </View>
      <View style={[styles.metaRow, { marginTop: sc(14) }]}>
        <Text style={[styles.age, { fontSize: sc(14) }]}>{article.age}</Text>
        <Text style={[styles.dots, { fontSize: sc(22) }]}>•••</Text>
      </View>
      <Text style={[styles.excerpt, { fontSize: sc(16), lineHeight: sc(24), marginTop: sc(18) }]}>
        {article.excerpt}
      </Text>
    </Pressable>
  );
}

export default function ArtikelScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sc = useScale();
  const articles = useArticles();
  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + sc(16), paddingBottom: sc(18) }]}>
        <Pressable
          accessibilityLabel="Kembali"
          onPress={() => router.navigate('/')}
          style={[styles.back, { width: sc(36), height: sc(36), borderRadius: sc(10), left: sc(40), top: insets.top + sc(14) }]}
        >
          <Ionicons name="chevron-back" size={sc(22)} color={Colors.primary} />
        </Pressable>
        <Text style={[styles.headerTitle, { fontSize: sc(18) }]}>ARTIKEL</Text>
        <Pressable
          accessibilityLabel="Tambah artikel"
          onPress={() => router.push('/article/add')}
          style={[styles.back, { width: sc(36), height: sc(36), borderRadius: sc(10), right: sc(40), left: undefined, top: insets.top + sc(14) }]}
        >
          <Ionicons name="add" size={sc(24)} color={Colors.primary} />
        </Pressable>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: sc(45), paddingTop: sc(10), paddingBottom: sc(110) }}
      >
        {articles.map((a) => (
          <ListItem key={a.id} article={a} />
        ))}
      </ScrollView>
      <Pressable
        accessibilityLabel="Tersimpan"
        style={[styles.fab, { width: sc(58), height: sc(58), borderRadius: sc(14), right: sc(20), bottom: sc(24) }]}
      >
        <Ionicons name="bookmark-outline" size={sc(30)} color={Colors.white} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  header: { alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontWeight: '800', color: Colors.navy, letterSpacing: 0.5 },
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
  card: {
    backgroundColor: '#FCFCFF',
    borderWidth: 1,
    borderColor: '#EEF0F6',
    shadowColor: Colors.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  author: { flexDirection: 'row', alignItems: 'center' },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Colors.white, fontWeight: '500' },
  authorName: { color: '#111', fontWeight: '500' },
  title: { fontWeight: '800', color: '#0B0B14' },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  age: { color: '#8F96A6' },
  dots: { color: '#222', fontWeight: '900', letterSpacing: 1 },
  excerpt: { color: '#3B3F66' },
  fab: {
    position: 'absolute',
    backgroundColor: '#1747D4',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1747D4',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
