import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import HeaderBanner from '@/components/HeaderBanner';
import SearchBar from '@/components/SearchBar';
import QuickAccessCard from '@/components/QuickAccessCard';
import ArticleCard from '@/components/ArticleCard';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { getArticles } from '@/services/api';
import { ARTICLES } from '@/constants/articles';
import { Article, QuickAccessItem } from '@/types';

const QUICK: QuickAccessItem[] = [
  { key: 'grafik', title: 'Grafik', background: Colors.cardBlue, route: '/grafik' },
  { key: 'data', title: 'Data Anak', background: Colors.cardPink, route: '/data-anak' },
  { key: 'artikel', title: 'Artikel', background: Colors.cardGreen, route: '/artikel' },
];

function QuickIcon({ name, size }: { name: string; size: number }) {
  switch (name) {
    case 'grafik':
      return <MaterialCommunityIcons name="finance" size={size} color="#1F9E8B" />;
    case 'data':
      return <MaterialCommunityIcons name="account-multiple-plus" size={size} color="#8E5BD6" />;
    default:
      return <MaterialCommunityIcons name="book" size={size} color="#0E8596" />;
  }
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sc = useScale();
  const [query, setQuery] = useState('');
  const [articles, setArticles] = useState<Article[]>(ARTICLES);

  useEffect(() => {
    let alive = true;
    getArticles().then((a) => alive && setArticles(a));
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(
    () => articles.filter((a) => a.title.toLowerCase().includes(query.trim().toLowerCase())),
    [articles, query],
  );

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: sc(30) }}
      >
        {/* blue backdrop ends in the middle of the first article card */}
        <View style={[styles.blue, { height: sc(608) }]} />

        <View style={{ paddingTop: Math.max(insets.top + 8, sc(70)) }}>
          <HeaderBanner>
            <SearchBar value={query} onChangeText={setQuery} />
          </HeaderBanner>

          <View style={[styles.quickRow, { marginTop: sc(36), paddingHorizontal: sc(20) }]}>
            {QUICK.map((q) => (
              <QuickAccessCard
                key={q.key}
                title={q.title}
                background={q.background}
                icon={<QuickIcon name={q.key} size={sc(40)} />}
                onPress={() => router.navigate(q.route)}
              />
            ))}
          </View>

          <Text style={[styles.sectionTitle, { fontSize: sc(18), marginTop: sc(14), marginBottom: sc(10), marginLeft: sc(27) }]}>
            Artikel Stunting
          </Text>
          <View style={{ paddingHorizontal: sc(27) }}>
            {filtered.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
            {filtered.length === 0 && <Text style={styles.empty}>Artikel tidak ditemukan</Text>}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  blue: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: Colors.primary },
  quickRow: { flexDirection: 'row', justifyContent: 'space-between' },
  sectionTitle: { fontWeight: '800', color: '#4A5F85' },
  empty: { textAlign: 'center', color: Colors.muted, marginTop: 20 },
});
