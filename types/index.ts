import type { ImageSource } from 'expo-image';

export interface Article {
  id: string;
  title: string;
  description: string;
  image: ImageSource | number;
  listImage: ImageSource | number;
  headerImage: ImageSource | number;
  shortTitle: string;
  detailTitle: string;
  hotText: string;
  hotNewsId: string;
  excerpt: string;
  age: string;
  date: string;
  author: string;
  avatarText: string;
  avatarColor: string;
  body: string[];
}

export interface Measurement {
  date: string;
  ageMonths: number;
  heightCm: number;
  weightKg: number;
}

export interface Child {
  measurements?: Measurement[];
  id: string;
  name: string;
  ageLabel: string;
  parent: string;
  photo?: ImageSource | number;
  birthDate?: string;
  gender?: string;
  weightHeight?: string;
  notes?: string;
}

export interface QuickAccessItem {
  key: string;
  title: string;
  background: string;
  route: '/grafik' | '/data-anak' | '/artikel';
}





export interface User {
  name: string;
  email: string;
  birthDate: string;
  phone: string;
  photo?: string;
}
