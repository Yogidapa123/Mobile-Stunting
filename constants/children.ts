import { Child } from '@/types';

export const INITIAL_CHILDREN: Child[] = [
  { id: '1', name: 'Akmal Bintoro', ageLabel: '1 th', parent: 'Yanto', gender: 'Laki-laki', measurements: [{ date: '1/7/2026', ageMonths: 6, heightCm: 66.5, weightKg: 7.8 }, { date: '1/10/2026', ageMonths: 9, heightCm: 70.5, weightKg: 8.6 }, { date: '1/1/2027', ageMonths: 12, heightCm: 74, weightKg: 9.2 }], photo: require('@/assets/images/child1.png') },
  { id: '2', name: 'Akbar Muhammad', ageLabel: '3 Bulan', parent: 'Tono', gender: 'Laki-laki', measurements: [{ date: '12/1/2026', ageMonths: 1, heightCm: 51, weightKg: 4 }, { date: '12/2/2026', ageMonths: 2, heightCm: 53.8, weightKg: 4.8 }, { date: '12/3/2026', ageMonths: 3, heightCm: 56.5, weightKg: 5.6 }], photo: require('@/assets/images/child2.png') },
  { id: '3', name: 'Sri Putri Karjono', ageLabel: '5 Bulan', parent: 'Yayuk', gender: 'Perempuan', measurements: [{ date: '1/1/2026', ageMonths: 1, heightCm: 50.5, weightKg: 3.9 }, { date: '1/3/2026', ageMonths: 3, heightCm: 58, weightKg: 5.6 }, { date: '1/5/2026', ageMonths: 5, heightCm: 63.5, weightKg: 7 }], photo: require('@/assets/images/child3.png') },
  { id: '4', name: 'Zenitsu Tono', ageLabel: '9 Bulan', parent: 'Joko', gender: 'Laki-laki', measurements: [{ date: '1/3/2026', ageMonths: 3, heightCm: 59.5, weightKg: 6 }, { date: '1/6/2026', ageMonths: 6, heightCm: 66, weightKg: 7.4 }, { date: '1/9/2026', ageMonths: 9, heightCm: 69, weightKg: 8.1 }], photo: require('@/assets/images/child4.png') },
  { id: '5', name: 'Alexander', ageLabel: '2 bulan', parent: 'Hasan', birthDate: '17 April 2026', gender: 'Laki-laki', measurements: [{ date: '1/1/2026', ageMonths: 0, heightCm: 48, weightKg: 3 }, { date: '1/2/2026', ageMonths: 1, heightCm: 49.5, weightKg: 4 }, { date: '1/3/2026', ageMonths: 2, heightCm: 50, weightKg: 5 }], weightHeight: '5 Kg dan 50 Cm', notes: 'susah minum asi karena Asi mumpet', photo: require('@/assets/images/child5.png') },
];


