import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Colors } from '@/constants/Colors';
import { useScale } from '@/hooks/useScale';
import { Article } from '@/types';

export default function ArticleCard({ article }: { article: Article }) {
  const sc = useScale();
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/article/[id]', params: { id: article.id } })}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }, { borderRadius: sc(24), padding: sc(16), marginBottom: sc(20) }]}>
      <Image
        source={article.image}
        contentFit="cover"
        style={{ width: sc(94), height: sc(94), borderRadius: sc(16) }}
      />
      <View style={[styles.texts, { marginLeft: sc(10) }]}>
        <Text style={[styles.title, { fontSize: sc(16) }]}>{article.title}</Text>
        <Text style={[styles.desc, { fontSize: sc(14), lineHeight: sc(17) }]}>
          {article.description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    shadowColor: '#0B1E45',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  texts: { flex: 1 },
  title: { fontWeight: '800', color: Colors.navy, marginBottom: 4 },
  desc: { color: Colors.navy },
});

