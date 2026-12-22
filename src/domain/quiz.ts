export type LearningStyle = 'visual' | 'auditori' | 'kinestetik';

export interface QuizOption {
  id: string;
  style: LearningStyle;
  label: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  prompt: string;
  context: string;
  options: [QuizOption, QuizOption, QuizOption];
}

export interface StyleProfile {
  key: LearningStyle;
  title: string;
  shortTag: string;
  summary: string;
  tips: [string, string, string, string];
}

export interface QuizBreakdown {
  visual: number;
  auditori: number;
  kinestetik: number;
}

export interface QuizEvaluation {
  primaryStyles: LearningStyle[];
  isCombined: boolean;
  headline: string;
  description: string;
  tips: string[];
  breakdown: QuizBreakdown;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    prompt: 'Saat guru atau dosen menjelaskan materi baru di kelas, kamu paling cepat paham kalau...',
    context: 'Situasi di kelas atau kuliah',
    options: [
      {
        id: 'q1-v',
        style: 'visual',
        label: 'Melihat diagram, bagan, atau coretan poin penting di papan tulis dan slide.',
      },
      {
        id: 'q1-a',
        style: 'auditori',
        label: 'Mendengarkan penjelasan lisan sambil menyimak intonasi dan contoh ceritanya.',
      },
      {
        id: 'q1-k',
        style: 'kinestetik',
        label: 'Langsung mencoba contoh soal atau mempraktikkan langkahnya sendiri.',
      },
    ],
  },
  {
    id: 'q2',
    number: 2,
    prompt: 'Waktu membuat catatan sebelum ujian, bentuk catatanmu biasanya seperti apa?',
    context: 'Cara merangkum materi',
    options: [
      {
        id: 'q2-v',
        style: 'visual',
        label: 'Tertata pakai penanda warna, kotak, panah penghubung, atau mind map.',
      },
      {
        id: 'q2-a',
        style: 'auditori',
        label: 'Berupa poin ringkas yang nanti dibaca ulang dengan suara pelan atau direkam.',
      },
      {
        id: 'q2-k',
        style: 'kinestetik',
        label: 'Penuh coretan latihan soal dan catatan langkah kerja hasil coba langsung.',
      },
    ],
  },
  {
    id: 'q3',
    number: 3,
    prompt: 'Kalau mencoba mengingat materi yang baru dipelajari kemarin, hal apa yang paling dulu muncul?',
    context: 'Cara mengingat informasi',
    options: [
      {
        id: 'q3-v',
        style: 'visual',
        label: 'Letak tulisannya di halaman buku, warna tandanya, atau bentuk gambarnya.',
      },
      {
        id: 'q3-a',
        style: 'auditori',
        label: 'Kalimat yang sempat diucapkan atau isi diskusi saat membahasnya.',
      },
      {
        id: 'q3-k',
        style: 'kinestetik',
        label: 'Urutan aktivitas saat mengerjakannya atau momen ketika mempraktikkannya.',
      },
    ],
  },
  {
    id: 'q4',
    number: 4,
    prompt: 'Suasana belajar mana yang paling membantu kamu bertahan fokus lebih lama?',
    context: 'Lingkungan belajar',
    options: [
      {
        id: 'q4-v',
        style: 'visual',
        label: 'Meja belajar rapi secara pandangan tanpa terlalu banyak barang berserakan.',
      },
      {
        id: 'q4-a',
        style: 'auditori',
        label: 'Ruangan tenang dari obrolan orang, atau ditemani suara audio yang stabil.',
      },
      {
        id: 'q4-k',
        style: 'kinestetik',
        label: 'Tempat yang leluasa buat ganti posisi duduk, berdiri sebentar, atau bergerak ringan.',
      },
    ],
  },
  {
    id: 'q5',
    number: 5,
    prompt: 'Saat harus menguasai banyak istilah atau rumus baru dalam waktu singkat, caramu biasanya...',
    context: 'Menghafal dan memahami konsep',
    options: [
      {
        id: 'q5-v',
        style: 'visual',
        label: 'Menulis ulang menjadi kartu ringkas atau tabel perbandingan biar terbayang polanya.',
      },
      {
        id: 'q5-a',
        style: 'auditori',
        label: 'Mengucapkannya berulang kali, bikin jembatan keledai, atau menjelaskan ke teman.',
      },
      {
        id: 'q5-k',
        style: 'kinestetik',
        label: 'Langsung mengerjakan variasi latihan dari soal paling dasar sampai yang rumit.',
      },
    ],
  },
  {
    id: 'q6',
    number: 6,
    prompt: 'Ketika mendapat tugas kelompok untuk membedah topik baru, peran apa yang paling pas?',
    context: 'Kerja kelompok',
    options: [
      {
        id: 'q6-v',
        style: 'visual',
        label: 'Merapikan alur presentasi, bagan konsep, atau tampilan datanya.',
      },
      {
        id: 'q6-a',
        style: 'auditori',
        label: 'Membahas ide lewat diskusi dan menjadi bagian yang mempresentasikan ke kelas.',
      },
      {
        id: 'q6-k',
        style: 'kinestetik',
        label: 'Menyiapkan alat uji, membuat contoh produk, atau menggarap bagian praktiknya.',
      },
    ],
  },
  {
    id: 'q7',
    number: 7,
    prompt: 'Kalau baru memakai aplikasi, software, atau alat baru, langkah pertamamu biasanya...',
    context: 'Belajar hal teknis baru',
    options: [
      {
        id: 'q7-v',
        style: 'visual',
        label: 'Melihat panduan bergambar, tangkapan layar, atau video demo singkat.',
      },
      {
        id: 'q7-a',
        style: 'auditori',
        label: 'Bertanya ke teman yang sudah paham atau mendengarkan penjelasan cara pakainya.',
      },
      {
        id: 'q7-k',
        style: 'kinestetik',
        label: 'Langsung menekan menu dan mencoba fiturnya sendiri dulu, baru cari panduan kalau mentok.',
      },
    ],
  },
  {
    id: 'q8',
    number: 8,
    prompt: 'Apa tanda yang paling sering bikin belajarmu cepat buyar?',
    context: 'Hambatan fokus',
    options: [
      {
        id: 'q8-v',
        style: 'visual',
        label: 'Teks bacaan terlalu padat dan polos tanpa pemisah bagian atau ilustrasi.',
      },
      {
        id: 'q8-a',
        style: 'auditori',
        label: 'Sekitar terlalu berisik oleh suara percakapan atau tidak ada tempat untuk diskusi.',
      },
      {
        id: 'q8-k',
        style: 'kinestetik',
        label: 'Terlalu lama duduk membaca teori tanpa ada latihan atau hal yang dikerjakan langsung.',
      },
    ],
  },
];

export const STYLE_PROFILES: Record<LearningStyle, StyleProfile> = {
  visual: {
    key: 'visual',
    title: 'Visual',
    shortTag: 'Peka terhadap pola, struktur halaman, dan gambaran utuh',
    summary:
      'Kamu lebih cepat menangkap hubungan antar konsep saat materinya bisa dilihat sebagai peta, bagan, atau tata letak yang rapi.',
    tips: [
      'Pakai maksimal 2 sampai 3 warna penanda (misalnya satu warna untuk definisi, satu untuk contoh, satu untuk rumus) agar halaman catatan tidak ramai.',
      'Ubah bab yang panjang menjadi bagan alur atau tabel perbandingan satu halaman sebelum mulai menghafal.',
      'Saat menonton video pembelajaran, aktifkan subtitle atau catat poin kerangkanya sambil menggambar sketsa sederhana.',
      'Sisakan ruang kosong di margin buku catatan untuk menuliskan kata kunci utama setiap paragraf.',
    ],
  },
  auditori: {
    key: 'auditori',
    title: 'Auditori',
    shortTag: 'Kuat menangkap alur cerita, diskusi, dan penjelasan lisan',
    summary:
      'Informasi lebih menempel di ingatanmu ketika didengar, diucapkan ulang, atau dibahas lewat tanya jawab dua arah.',
    tips: [
      'Setelah membaca satu subbab, tutup buku lalu jelaskan ulang intinya dengan suaramu sendiri seolah sedang mengajar teman.',
      'Rekam rangkuman singkat berdurasi 2 sampai 3 menit di HP untuk diputar ulang saat di perjalanan atau sebelum tidur.',
      'Belajar bareng satu atau dua teman untuk sesi saling tanya jawab jauh lebih efektif daripada membaca diam berjam-jam.',
      'Kalau terganggu suara bising, gunakan earplug atau suara latar yang konstan tanpa lirik vokal.',
    ],
  },
  kinestetik: {
    key: 'kinestetik',
    title: 'Kinestetik',
    shortTag: 'Paling cepat paham lewat praktik, simulasi, dan pengalaman langsung',
    summary:
      'Teori terasa masuk akal buatmu saat ada hal nyata yang disentuh, dicoba, dipecahkan lewat soal, atau dikaitkan dengan aktivitas.',
    tips: [
      'Jangan habiskan waktu terlalu lama hanya membaca teori; begitu paham dasar 10 menit, langsung kerjakan 3 sampai 5 soal latihan.',
      'Gunakan pola belajar 25 menit fokus lalu 5 menit jeda berdiri atau peregangan singkat supaya konsentrasi tetap segar.',
      'Buat proyek mini, eksperimen kecil, atau simulasi kasus nyata dari materi kuliah atau pelajaran yang sedang dipelajari.',
      'Saat menghafal, jalan pelan di kamar atau gunakan kartu flash fisik yang bisa kamu susun dan acak dengan tangan.',
    ],
  },
};

export function evaluateAnswers(answers: Record<string, LearningStyle>): QuizEvaluation {
  const breakdown: QuizBreakdown = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const picked = answers[question.id];
    if (picked) {
      breakdown[picked] += 1;
    }
  }

  const ordered: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];
  const maxScore = Math.max(breakdown.visual, breakdown.auditori, breakdown.kinestetik);
  const winners = ordered.filter((style) => breakdown[style] === maxScore);

  if (winners.length === 1) {
    const profile = STYLE_PROFILES[winners[0]];
    return {
      primaryStyles: winners,
      isCombined: false,
      headline: `Gaya belajar dominanmu: ${profile.title}`,
      description: profile.summary,
      tips: [...profile.tips],
      breakdown,
    };
  }

  const winnerTitles = winners.map((key) => STYLE_PROFILES[key].title).join(' & ');
  const combinedTips = winners.flatMap((key) => STYLE_PROFILES[key].tips.slice(0, 2));

  return {
    primaryStyles: winners,
    isCombined: true,
    headline: `Kecenderungan seimbang: ${winnerTitles}`,
    description:
      'Dari 8 jawabanmu, kamu memadukan lebih dari satu cara belajar dengan skor yang sama kuat. Ini membantu kamu lebih fleksibel menyesuaikan metode tergantung jenis materinya.',
    tips: combinedTips,
    breakdown,
  };
}
