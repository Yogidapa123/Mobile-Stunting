import { useSyncExternalStore } from 'react';
import { ARTICLES } from '@/constants/articles';
import { Article } from '@/types';

let articles: Article[] = ARTICLES;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export interface NewArticle {
  title: string;
  description: string;
  content: string;
  imageUri: string;
  author: string;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? 'U') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}

export function addArticle(data: NewArticle): Article {
  const now = new Date();
  const text = data.content.trim();
  const article: Article = {
    id: String(Date.now()),
    title: data.title.trim(),
    shortTitle: data.title.trim(),
    detailTitle: data.title.trim(),
    description: data.description.trim() || text.slice(0, 80),
    excerpt: text.length > 80 ? `${text.slice(0, 80)}.....` : text,
    age: 'Baru saja',
    date: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'long' }),
    author: data.author,
    avatarText: initials(data.author),
    avatarColor: '#2864E8',
    hotText: articles[0]?.title ?? '',
    hotNewsId: articles[0]?.id ?? '1',
    image: { uri: data.imageUri },
    listImage: { uri: data.imageUri },
    headerImage: { uri: data.imageUri },
    body: text.split(/\n+/).filter(Boolean),
  };
  articles = [article, ...articles];
  listeners.forEach((l) => l());
  return article;
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function useArticles(): Article[] {
  return useSyncExternalStore(subscribe, () => articles, () => articles);
}
