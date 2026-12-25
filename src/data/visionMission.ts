import type { VisionMissionEntry } from '../types';

/**
 * Data Visi dan Misi resmi OSAKABO periode 2026/2027.
 *
 * Catatan penting:
 * - Teks OSIS disalin apa adanya dari poster PILKETOS Periode 26/27 (tanpa bagian program kerja).
 * - Teks MPK disalin apa adanya dari materi resmi MPK Periode 26/27 (tanpa bagian program kerja).
 * - Apabila ada pembaruan redaksi resmi, perbarui langsung objek di bawah ini.
 */
export const VISION_MISSION_DATA: VisionMissionEntry[] = [
  {
    group: 'OSIS',
    label: 'Visi & Misi OSIS',
    sourceNote: 'Sumber: Poster PILKETOS Periode 26/27',
    visi: 'Menjadikan OSIS sebagai agen perubahan atau roda penggerak sekaligus sebagai role model yang aktif dan kolaboratif guna melahirkan generasi STM yang berprestasi tanpa batas.',
    misi: [
      'Menanamkan disiplin, tanggung jawab, integritas, dan rasa saling menghargai untuk mempererat kebersamaan seluruh siswa.',
      'Menggelar berbagai kegiatan yang menarik, edukatif, kompetitif, dan menghibur untuk menguji mental juara siswa.',
      'Membuka saluran komunikasi yang efektif antara siswa dan pihak sekolah untuk memfasilitasi pengajuan saran, keluhan, atau ide ide konstruktif.',
      'Menggerakkan organisasi yang aktif dan sinergis bersama sekolah, ekstrakurikuler, dan seluruh elemen siswa.',
      'Menyediakan ruang kolaborasi teknologi, konten kreatif, hingga aksi montir dan teknisi keliling untuk warga sekitar.',
      'Menggalakkan tidak ada istilah junior dan senior semua saling membantu.',
    ],
  },
  {
    group: 'MPK',
    label: 'Visi & Misi MPK',
    sourceNote: 'Sumber: Materi Resmi MPK Periode 26/27',
    visi: 'Menjadikan MPK sebagai wadah bagi seluruh siswa untuk menyampaikan aspirasi, pendapat, dan keluhan dengan nyaman, terbuka, serta bertanggung jawab.',
    misi: [
      'Menampung seluruh aspirasi siswa dan menyalurkannya secara adil, transparan, dan bertanggung jawab.',
      'Menghadirkan wadah aspirasi digital yang mudah diakses kapan saja, seperti Google Form, DM Instagram MPK, dan pemindaian QR Code yang tersedia di setiap kelas.',
      'Memperkuat komunikasi dan kerja sama antara MPK, OSIS, guru, serta seluruh siswa guna menciptakan lingkungan sekolah yang harmonis dan meminimalkan miskomunikasi.',
    ],
  },
];
