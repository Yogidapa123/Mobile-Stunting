import { Article, Child } from '@/types';
import { ARTICLES } from '@/constants/articles';
import { INITIAL_CHILDREN } from '@/constants/children';

// Point this to the backend REST API (which talks to MySQL).
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:3000/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`);
  return res.json() as Promise<T>;
}

export async function getArticles(): Promise<Article[]> {
  try {
    return await request<Article[]>('/articles');
  } catch {
    return ARTICLES; // offline fallback
  }
}

export async function getChildren(): Promise<Child[]> {
  try {
    return await request<Child[]>('/children');
  } catch {
    return INITIAL_CHILDREN;
  }
}

export function addChild(child: Omit<Child, 'id'>): Promise<Child> {
  return request<Child>('/children', {
    method: 'POST',
    body: JSON.stringify(child),
  });
}

