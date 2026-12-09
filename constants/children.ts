import { Child } from '@/types';

export const INITIAL_CHILDREN: Child[] = [
  { id: '1', name: 'Akmal Bintoro', ageLabel: '1 th', parent: 'Yanto', photo: require('@/assets/images/child1.png') },
  { id: '2', name: 'Akbar Muhammad', ageLabel: '3 Bulan', parent: 'Tono', photo: require('@/assets/images/child2.png') },
  { id: '3', name: 'Sri Putri Karjono', ageLabel: '5 Bulan', parent: 'Yayuk', photo: require('@/assets/images/child3.png') },
  { id: '4', name: 'Zenitsu Tono', ageLabel: '9 Bulan', parent: 'Joko', photo: require('@/assets/images/child4.png') },
  { id: '5', name: 'Alexander', ageLabel: '2 bulan', parent: 'Hasan', birthDate: '17 April 2026', gender: 'Laki-laki', weightHeight: '5 Kg dan 50 Cm', notes: 'susah minum asi karena Asi mumpet', photo: require('@/assets/images/child5.png') },
];

