import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const id: LandingMessages = {
  meta: {
    title: 'VoCat - Kamus kosakata milikmu',
    description:
      'Catat kata yang belum kamu tahu, lalu VoCat terus menampilkannya lewat widget dan notifikasi, dan dengan FSRS menanyakannya lagi tepat sebelum kamu lupa. Empat jenis kuis, tanpa batas jumlah kata, bisa dipakai offline, dan cadangan ke Google Drive.',
  },
  header: {
    themeToggle: 'Ganti mode terang dan gelap',
    languageMenu: 'Bahasa',
    download: 'Unduh aplikasi',
  },
  backToTop: 'Kembali ke atas',
  stores: {
    [Store.AppStore]: { action: 'Download di', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Dapatkan di', name: 'Google Play' },
  },
  hero: {
    titleLines: ['Sering dilihat, jadi hafal.', 'Kamus kosakata milikmu'],
    lead: 'Belajar efektif, tanpa batas jumlah kata.',
    screenAlt: 'Layar perkenalan VoCat: itinerary perlahan memudar lalu muncul lagi dengan stabilo, di atas tulisan “Kami tunjukkan lagi saat kamu mulai lupa”',
    banner: {
      word: 'itinerary',
      meaning: 'rencana perjalanan',
      taglineLines: ['Kami tunjukkan lagi', 'saat kamu mulai lupa'],
    },
  },
  forgetting: {
    title: 'Ditanya lagi saat mulai lupa.',
    body: 'VoCat memakai FSRS, algoritma pengulangan berjarak, untuk menghitung kapan kamu akan lupa tiap kata, lalu menanyakannya tepat sebelum itu. Makin kamu ingat sebuah kata, makin jauh jadwal ulangan berikutnya. Tidak perlu buang waktu untuk kata yang sudah hafal.',
    learned: 'Dipelajari',
    review: 'Ulangan {value}',
    interval: '{value} hari kemudian',
  },
  wordReport: {
    title: 'Tidak perlu mengulang semuanya.',
    body: 'VoCat mengingat kata, arti, kelas kata, dan contoh secara terpisah, lalu hanya menanyakan bagian yang masih kamu ragukan. Tiap bagian punya tingkat ingatan dan jadwal ulang sendiri, jadi kalau katanya sudah hafal tapi artinya masih samar, artinya akan diulang lebih cepat.',
    screenAlt: 'Riwayat belajar FSRS untuk allocate: kata, arti, kelas kata, dan contoh masing-masing punya tingkat ingatan dan jadwal ulangan sendiri, dan baris arti yang dibuka menampilkan kurva lupa serta ulangan berikutnya pada 21 Desember',
  },
  quiz: {
    title: 'Kerjakan berbagai kuis, kata-katanya pun nempel.',
    body: 'Balik kartu, pilih jawaban, tulis sendiri, atau cukup dengarkan. Lalu ulangi hanya kata yang salah.',
    tryHint: 'Klik untuk mencobanya sendiri.',
    modes: {
      [QuizMode.Flashcard]: { name: 'Kartu flash', description: 'Balik kartu satu per satu dan pisahkan kata yang sudah dan belum kamu tahu.' },
      [QuizMode.MultipleChoice]: { name: 'Pilihan ganda', description: 'Pilih kata yang benar dari empat pilihan.' },
      [QuizMode.Dictation]: { name: 'Dikte', description: 'Lihat artinya, lalu ketik ejaannya sendiri.' },
      [QuizMode.Blinker]: { name: 'Kedip', description: 'Kata dan arti terus muncul bergantian dan dibacakan. Di bus atau saat olahraga.' },
    },
    app: {
      vocabulary: 'Kosakata Inggris Penting',
      words: [
        { word: 'abundant', pos: 'kata sifat', meanings: ['berlimpah', 'banyak'] },
        { word: 'reluctant', pos: 'kata sifat', meanings: ['enggan', 'segan'] },
        { word: 'vivid', pos: 'kata sifat', meanings: ['jelas', 'cerah'] },
        { word: 'diligent', pos: 'kata sifat', meanings: ['rajin', 'tekun'] },
      ],
      languages: { word: 'en-US', meaning: 'id-ID' },
      nero: 'Nero',
      guides: {
        [QuizMode.Flashcard]: 'Kalau tahu katanya, geser ke kanan (🙆‍♂️️), kalau tidak, geser ke kiri (🙅‍♀️)!',
        [QuizMode.MultipleChoice]: 'Pilih Kata yang sesuai dengan Arti!',
        [QuizMode.Dictation]: 'Penilaian mengabaikan huruf besar-kecil, karakter khusus, dan teks dalam tanda kurung.',
        [QuizMode.Blinker]: 'Tekan tombol putar di bawah dan aku bacakan semua katanya. Untuk mengedit kata, tekan dan tahan.',
      },
      familiar: {
        [Familiar.Unmarked]: { label: 'Kata belum ditandai', toast: 'Hapus tanda' },
        [Familiar.Familiar]: { label: 'Kata hafal', toast: 'Tandai hafal' },
        [Familiar.Unfamiliar]: { label: 'Kata ragu', toast: 'Tandai ragu' },
      },
      dictationHint: 'Masukkan Kata.',
      right: 'Benar',
      wrong: 'Salah',
      buttons: {
        dontKnow: 'Belum tahu',
        know: 'Sudah tahu',
        rewind: 'Kembali ke kartu sebelumnya',
        previous: 'Sebelumnya',
        next: 'Berikutnya',
        submit: 'Kirim',
        retry: 'Ulangi',
        speak: 'Bacakan kata',
        showAnswer: 'Lihat jawaban',
        play: 'Putar',
        pause: 'Jeda',
      },
    },
  },
  glance: {
    title: 'Tanpa buka aplikasi, katanya tetap kelihatan.',
    body: 'Setiap kali melihat ponsel, kata yang kamu catat ada di depan mata. Tanpa menyisihkan waktu khusus, kamu terus melihatnya.',
    items: {
      [AppScreen.HomeWidget]: {
        title: 'Widget layar utama',
        body: 'Menampilkan kata dari kamus yang kamu pilih, lengkap dengan arti, kelas kata, dan contoh. Seberapa sering berganti, kamu yang atur.',
        screenAlt: 'Widget layar utama yang menampilkan no big deal beserta kelas kata, arti, dan contoh kalimat',
      },
      [AppScreen.LockScreen]: {
        title: 'Layar kunci dan notifikasi kata',
        body: 'Pasang kata di layar kunci dan terima notifikasi kata, bahkan setiap 15 menit.',
        screenAlt: 'Layar kunci dengan notifikasi kata reimburse dan widget layar kunci yang menampilkan no big deal',
      },
    },
  },
  ownership: {
    title: 'Tanpa batas. Tanpa internet. Bahasa apa pun.',
    points: {
      [OwnershipPoint.Unlimited]: { title: 'Tanpa batas jumlah kata', body: 'Buat kamus dan kata sebanyak yang kamu mau.' },
      [OwnershipPoint.Import]: { title: 'Impor dari Excel, Google Sheets, CSV', body: 'Kata yang sudah dikumpulkan di Excel, Google Sheets, atau file CSV bisa dimasukkan sekaligus.' },
      [OwnershipPoint.Offline]: { title: 'Mendukung offline', body: 'Aplikasi tetap bisa dipakai tanpa internet.' },
      [OwnershipPoint.Languages]: { title: 'Mendukung {count} bahasa', body: 'Inggris, Jepang, Mandarin, dan banyak lagi. Kata dari bahasa apa pun bisa kamu simpan.' },
      [OwnershipPoint.Backup]: {
        title: 'Cadangan dan sinkronisasi Google Drive',
        body: 'Cadangkan dengan sekali ketuk, dan kamus di ponsel serta tablet selalu sama.',
      },
      [OwnershipPoint.Share]: { title: 'Bagikan kamus', body: 'Kirim kamus ke teman dan belajar bersama.' },
    },
  },
  features: {
    title: 'Sedikit tiap hari, tanpa putus.',
    items: {
      [AppScreen.Calendar]: {
        title: 'Hari belajarmu tercatat di kalender.',
        body: 'Ketuk tanggal untuk melihat kata yang ditambahkan hari itu, atau kerjakan kuis dengan kata-kata itu saja.',
        screenAlt: 'Kalender Desember dengan jumlah kata tiap hari dan daftar kata yang ditambahkan tanggal 13',
      },
      [AppScreen.QuizPraise]: {
        title: 'Dapat 100, dipuji kucing.',
        body: 'Untuk setiap nilai, kucingnya bilang hal yang berbeda. Kalau benar semua, ada pujian kecil yang bikin nagih.',
        screenAlt: 'Kuis kartu flash dengan 10 jawaban benar semua dan nilai 100, sementara kucingnya memuji',
      },
      [AppScreen.Statistics]: {
        title: 'Tahu apa yang perlu diulang hari ini.',
        body: 'Lihat rata-rata ingatan dan jadwal ulangan berikutnya sekilas. Cukup selesaikan bagian hari ini.',
        screenAlt: 'Statistik belajar dengan rata-rata ingatan, ulangan hari ini, dan grafik belajar serta jadwal ulangan',
      },
      [AppScreen.DarkMode]: {
        title: 'Tidak silau di malam hari.',
        body: 'Bukan pencinta kucing? Ada tema anjing Nell. Setiap tema punya versi gelap, jadi belajar di kasur dengan lampu mati pun nyaman.',
        screenAlt: 'Daftar kamus dalam versi hitam tema anjing Nell, dengan anjing yang mengintip di atas setiap kamus',
      },
    },
  },
  reviews: {
    title: 'Percayai ulasan, bukan iklan.',
  },
  closing: {
    title: 'Ketemu kata baru hari ini? Catat sekarang.',
    body: 'Gratis. Kamu cukup mencatat, urusan menampilkannya lagi serahkan ke VoCat.',
  },
  footer: {
    contact: 'Kontak',
  },
};
