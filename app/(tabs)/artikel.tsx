import React from 'react';
import Screen from '@/components/Screen';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES } from '@/constants/articles';

export default function ArtikelScreen() {
  return (
    <Screen title="Artikel">
      {ARTICLES.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </Screen>
  );
}
