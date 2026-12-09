import type { ImageSource } from 'expo-image';

export interface Article {
  id: string;
  title: string;
  description: string;
  image: ImageSource | number;
}

export interface Child {
  id: string;
  name: string;
  ageMonths: number;
  heightCm: number;
  weightKg: number;
}

export interface QuickAccessItem {
  key: string;
  title: string;
  background: string;
  route: '/grafik' | '/data-anak' | '/artikel';
}
