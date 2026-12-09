import { Child, Measurement } from '@/types';

export type Mode = 'tb' | 'bb';
export type Level = 'severe' | 'bad' | 'risk' | 'normal' | 'over';

/**
 * Approximate WHO child growth reference (0-24 months): median and standard
 * deviation per month. Z-score = (value - median) / SD. For screening support
 * only, not a clinical diagnosis.
 */
export const REF_MONTHS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 18, 21, 24];

const REF = {
  tb: {
    male: {
      median: [49.9, 54.7, 58.4, 61.4, 63.9, 65.9, 67.6, 69.2, 70.6, 72.0, 73.3, 74.5, 75.7, 79.1, 82.3, 85.1, 87.8],
      sd: [1.9, 1.95, 2.0, 2.1, 2.15, 2.2, 2.2, 2.25, 2.3, 2.35, 2.35, 2.4, 2.4, 2.6, 2.8, 3.1, 3.4],
    },
    female: {
      median: [49.1, 53.7, 57.1, 59.8, 62.1, 64.0, 65.7, 67.3, 68.7, 70.1, 71.5, 72.8, 74.0, 77.5, 80.7, 83.7, 86.4],
      sd: [1.85, 1.9, 1.95, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.4, 2.45, 2.5, 2.55, 2.5, 2.5, 2.4, 2.4],
    },
  },
  bb: {
    male: {
      median: [3.3, 4.5, 5.6, 6.4, 7.0, 7.5, 7.9, 8.3, 8.6, 8.9, 9.2, 9.4, 9.6, 10.3, 10.9, 11.5, 12.2],
      sd: [0.4, 0.5, 0.6, 0.7, 0.7, 0.75, 0.75, 0.8, 0.8, 0.85, 0.9, 0.9, 0.95, 1.0, 1.1, 1.2, 1.25],
    },
    female: {
      median: [3.2, 4.2, 5.1, 5.8, 6.4, 6.9, 7.3, 7.6, 7.9, 8.2, 8.5, 8.7, 8.9, 9.6, 10.2, 10.9, 11.5],
      sd: [0.4, 0.5, 0.55, 0.65, 0.7, 0.75, 0.8, 0.8, 0.85, 0.9, 0.95, 1.0, 1.0, 1.1, 1.15, 1.2, 1.25],
    },
  },
} as const;

function interp(arr: readonly number[], month: number): number {
  const m = Math.max(0, Math.min(24, month));
  for (let i = 0; i < REF_MONTHS.length - 1; i++) {
    const a = REF_MONTHS[i];
    const b = REF_MONTHS[i + 1];
    if (m >= a && m <= b) {
      const t = (m - a) / (b - a);
      return arr[i] + (arr[i + 1] - arr[i]) * t;
    }
  }
  return arr[arr.length - 1];
}

export function isFemale(child: Child): boolean {
  return (child.gender ?? '').toLowerCase().startsWith('p');
}

export function reference(mode: Mode, female: boolean, month: number) {
  const t = REF[mode][female ? 'female' : 'male'];
  return { median: interp(t.median, month), sd: interp(t.sd, month) };
}

/** Value of the curve at a given z (e.g. -2 for the -2 SD line). */
export function curveValue(mode: Mode, female: boolean, month: number, z: number) {
  const { median, sd } = reference(mode, female, month);
  return median + z * sd;
}

export function zScore(mode: Mode, female: boolean, month: number, value: number) {
  const { median, sd } = reference(mode, female, month);
  return (value - median) / sd;
}

export function fmtZ(z: number): string {
  return z.toFixed(2).replace('.', ',');
}

export interface Status {
  level: Level;
  label: string;
  note: string;
  color: string;
  bg: string;
}

export function classify(mode: Mode, z: number): Status {
  if (z < -3) {
    return {
      level: 'severe',
      label: mode === 'tb' ? 'STUNTING BERAT' : 'GIZI BURUK',
      note: mode === 'tb' ? 'Sangat pendek' : 'Berat badan sangat kurang',
      color: '#E53935',
      bg: '#FDECEC',
    };
  }
  if (z < -2) {
    return {
      level: 'bad',
      label: mode === 'tb' ? 'STUNTING' : 'GIZI KURANG',
      note: mode === 'tb' ? 'Pendek' : 'Berat badan kurang',
      color: '#E53935',
      bg: '#FDECEC',
    };
  }
  if (z < -1) {
    return {
      level: 'risk',
      label: mode === 'tb' ? 'BERISIKO STUNTING' : 'BERISIKO GIZI KURANG',
      note: 'Perlu diperhatikan',
      color: '#F59E0B',
      bg: '#FFF3E0',
    };
  }
  if (z > (mode === 'tb' ? 3 : 2)) {
    return {
      level: 'over',
      label: mode === 'tb' ? 'TINGGI' : 'BERAT BERLEBIH',
      note: 'Di atas rata-rata',
      color: '#2864E8',
      bg: '#EAF2FF',
    };
  }
  return { level: 'normal', label: 'NORMAL', note: 'Sesuai standar WHO', color: '#2E9E5B', bg: '#E4F7EB' };
}

export function describe(mode: Mode, status: Status): string {
  const what = mode === 'tb' ? 'Tinggi badan' : 'Berat badan';
  switch (status.level) {
    case 'severe':
    case 'bad':
      return `${what} anak berada di bawah -2 SD standar WHO menurut usianya.`;
    case 'risk':
      return `${what} anak mendekati batas bawah standar WHO menurut usianya.`;
    case 'over':
      return `${what} anak berada di atas rentang standar WHO menurut usianya.`;
    default:
      return `${what} anak sesuai dengan standar WHO menurut usianya.`;
  }
}

export function recommendations(mode: Mode, level: Level): string[] {
  if (level === 'severe' || level === 'bad') {
    return [
      'Memberikan Mpasi bergizi',
      'Memberikan Protein dari Ayam, Telur, dan Ikan',
      'Frekuensi makan ditingkatkan 2x',
      'Tambahkan makanan tambahan',
      'Segera konsultasi ke tenaga kesehatan',
    ];
  }
  if (level === 'risk') {
    return [
      mode === 'tb' ? 'Perbanyak protein hewani setiap hari' : 'Tambahkan porsi makan dan camilan sehat',
      'Pantau pertumbuhan setiap bulan di Posyandu',
      'Jaga kebersihan makanan dan lingkungan',
      'Lengkapi imunisasi sesuai jadwal',
    ];
  }
  if (level === 'over') {
    return [
      'Atur porsi makan sesuai usia',
      'Kurangi makanan dan minuman manis',
      'Ajak anak aktif bergerak',
      'Pantau pertumbuhan setiap bulan',
    ];
  }
  return [
    'Pertahankan pola makan gizi seimbang',
    'Teruskan pemberian ASI / MPASI sesuai usia',
    'Timbang dan ukur rutin di Posyandu',
    'Lengkapi imunisasi sesuai jadwal',
  ];
}

export function parseAgeMonths(label: string): number | null {
  const m = label.toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*(th|tahun|bulan|bln)?/);
  if (!m) return null;
  const n = parseFloat(m[1].replace(',', '.'));
  const unit = m[2] ?? 'bulan';
  return unit === 'th' || unit === 'tahun' ? n * 12 : n;
}

function today(): string {
  const d = new Date();
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

/** Builds a measurement from free text such as "2 Bulan" and "5 Kg dan 50 Cm". */
export function measurementFromText(ageLabel: string, weightHeight: string): Measurement | null {
  const kg = weightHeight.match(/(\d+(?:[.,]\d+)?)\s*kg/i);
  const cm = weightHeight.match(/(\d+(?:[.,]\d+)?)\s*cm/i);
  const age = parseAgeMonths(ageLabel);
  if (!kg || !cm || age === null) return null;
  return {
    date: today(),
    ageMonths: age,
    weightKg: parseFloat(kg[1].replace(',', '.')),
    heightCm: parseFloat(cm[1].replace(',', '.')),
  };
}

/** Measurements of a child; for children added through the form, the entered weight/height is used. */
export function getMeasurements(child: Child): Measurement[] {
  if (child.measurements && child.measurements.length > 0) return child.measurements;
  const m = measurementFromText(child.ageLabel, child.weightHeight ?? '');
  return m ? [m] : [];
}

export function valueOf(m: Measurement, mode: Mode): number {
  return mode === 'tb' ? m.heightCm : m.weightKg;
}

