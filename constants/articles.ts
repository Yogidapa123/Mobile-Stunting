import { Article } from '@/types';

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Apakah Stunting itu Berbahaya',
    shortTitle: 'Apakah Stunting Berbahaya',
    detailTitle: 'Apakah Stunting Berbahaya',
    hotText: 'Penyakit ini sebernarnya bahaya gak sih',
    hotNewsId: '2',
    description: 'Artikel ini akan membahas mengenai bahaya stunting',
    excerpt: 'Stunting dapat menyebabkan gangguan tumbuh kembang pada anak.....',
    age: '3 Hari',
    date: '28 January',
    author: 'Posyandu Mawar',
    avatarText: 'PM',
    avatarColor: '#F59E0B',
    image: require('@/assets/images/article1.png'),
    listImage: require('@/assets/images/list1.png'),
    headerImage: require('@/assets/images/detail1.png'),
    body: [
      'Stunting adalah kondisi gagal tumbuh pada anak yang disebabkan oleh kekurangan gizi dalam jangka waktu yang panjang, terutama pada periode penting sejak masa kehamilan hingga usia dua tahun. Anak yang mengalami stunting memiliki tinggi badan yang lebih rendah dibandingkan standar usianya berdasarkan kurva pertumbuhan WHO.',
      'Kondisi ini tidak hanya berkaitan dengan faktor makanan, tetapi juga dipengaruhi oleh infeksi berulang, pola asuh, sanitasi lingkungan, serta akses terhadap layanan kesehatan.',
      'Dampak stunting tidak hanya terlihat pada pertumbuhan fisik, tetapi juga pada perkembangan otak, kemampuan belajar, daya tahan tubuh, dan produktivitas anak saat dewasa. Karena itu stunting termasuk masalah kesehatan yang berbahaya dan perlu dicegah sejak dini.',
    ],
  },
  {
    id: '2',
    title: 'Pencegahan Stunting apa sih ?',
    shortTitle: 'Pencegahan Stunting apa sih?',
    detailTitle: 'Pencegahan stunting apa sih ?',
    hotText: 'Apakah Stunting Berbahaya',
    hotNewsId: '1',
    description:
      'Penjelasan bahaya atau tidak nya stunting pada kesehatan bayi yang rentan',
    excerpt: 'Kesehatan pada Bayi banyak faktor akan tetapi penting nya penyakit stunting.....',
    age: '1 Minggu',
    date: '28 Febuary',
    author: 'Posyandu Mawar',
    avatarText: 'PM',
    avatarColor: '#F04A12',
    image: require('@/assets/images/article2.png'),
    listImage: require('@/assets/images/list2.png'),
    headerImage: require('@/assets/images/detail2.png'),
    body: [
      'Pencegahan stunting perlu dilakukan sejak dini, bahkan sebelum anak lahir, karena kondisi ini berkaitan dengan asupan gizi dan kesehatan dalam jangka panjang. Upaya pencegahan dimulai dari ibu hamil dengan memastikan kebutuhan nutrisi terpenuhi, seperti mengonsumsi makanan bergizi seimbang yang kaya protein, zat besi, asam folat, dan vitamin lainnya. Pemeriksaan kehamilan secara rutin juga penting untuk memantau kesehatan ibu dan perkembangan janin.',
      'Setelah anak lahir, pencegahan dilanjutkan dengan pemberian ASI eksklusif selama enam bulan pertama, karena ASI mengandung nutrisi lengkap yang dibutuhkan bayi. Setelah itu, anak perlu diberikan makanan pendamping ASI yang bergizi, imunisasi lengkap, serta dipantau pertumbuhannya setiap bulan di Posyandu.',
      'Selain asupan gizi, menjaga kebersihan lingkungan, membiasakan cuci tangan, dan menyediakan air bersih juga membantu anak terhindar dari infeksi berulang yang dapat memicu stunting.',
    ],
  },
  {
    id: '3',
    title: 'Penyebab nya apa sih?',
    shortTitle: 'Penyebabnya Apa sih Stunting?',
    detailTitle: 'Penyebab Apa sih Stunting ?',
    hotText: 'Stunting banyak menewaskan banyak Balita',
    hotNewsId: '1',
    description: 'Artikel ini akan membahas mengenai penyebab stunting',
    excerpt: 'Penyebab stunting antara lain kurang gizi, infeksi berulang, dan pola asuh.....',
    age: '1 Bulan',
    date: '28 Mart',
    author: 'Posyandu Mawar',
    avatarText: 'UX',
    avatarColor: '#4A90E2',
    image: require('@/assets/images/article3.png'),
    listImage: require('@/assets/images/list3.png'),
    headerImage: require('@/assets/images/detail3.png'),
    body: [
      'Penyebab stunting sebenarnya tidak hanya satu, tetapi merupakan kombinasi dari beberapa faktor yang terjadi dalam jangka waktu lama. Secara umum, stunting disebabkan oleh kekurangan gizi kronis sejak masa kehamilan hingga anak berusia dua tahun. Jika ibu hamil tidak mendapatkan asupan nutrisi yang cukup, maka pertumbuhan janin dapat terganggu dan berlanjut setelah anak lahir.',
      'Selain itu, pola makan anak yang tidak seimbang juga menjadi penyebab utama, misalnya kurangnya asupan protein, vitamin, dan mineral yang dibutuhkan untuk pertumbuhan. Kurangnya pemberian ASI eksklusif dan pemberian makanan pendamping ASI yang tidak tepat turut meningkatkan risiko.',
      'Faktor lain meliputi infeksi berulang seperti diare, sanitasi dan air bersih yang buruk, serta terbatasnya akses ke layanan kesehatan dan pengetahuan orang tua tentang gizi.',
    ],
  },
];

export function getArticleById(id: string): Article | undefined {
  return ARTICLES.find((a) => a.id === id);
}
