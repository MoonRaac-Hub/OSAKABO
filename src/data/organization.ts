import type { DepartmentItem, MemberItem } from '../types';

/**
 * Helper untuk membuat 6 slot siluet sementara pada setiap divisi.
 * Ganti array `members` per divisi dengan data asli ketika struktur resmi siap dipublikasikan.
 *
 * Contoh format data asli:
 * {
 *   id: 'osis-inti-1',
 *   foto: '/assets/pengurus/osis-inti-1.jpg', // atau null jika belum ada foto
 *   nama: 'Nama Lengkap Pengurus',
 *   panggilan: 'Panggilan',
 *   jabatan: 'Ketua OSIS',
 *   kelas: 'XI Jurusan 1',
 *   isPlaceholder: false,
 * }
 */
export function createSilhouetteSlots(prefix: string, count = 6): MemberItem[] {
  return Array.from({ length: count }, (_, idx) => {
    const slot = String(idx + 1).padStart(2, '0');
    return {
      id: `${prefix}-${slot}`,
      foto: null,
      nama: `Slot Pengurus ${slot}`,
      panggilan: '—',
      jabatan: 'Jabatan belum diisi',
      kelas: 'Kelas belum diisi',
      isPlaceholder: true,
    };
  });
}

/**
 * Mengisi satu divisi: tulis pengurus yang sudah ada, sisanya otomatis siluet.
 * `total` = jumlah kartu yang tampil. Ubah angka itu untuk menambah atau mengurangi slot.
 */
export function isiSlot(prefix: string, total: number, terisi: MemberItem[]): MemberItem[] {
  return [...terisi, ...createSilhouetteSlots(prefix, total).slice(terisi.length)];
}

/**
 * Struktur OSIS SMKN 2 Bojonegoro Periode 2026/2027:
 * 1 Pengurus Inti + 10 Sekbid (urutan dapat diubah bebas di array ini).
 */
export const OSIS_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'osis-pengurus-inti',
    code: 'INTI',
    name: 'Pengurus Inti OSIS',
    shortName: 'Pengurus Inti',
    group: 'OSIS',
    isCore: true,
    description:
      'Jajaran pimpinan inti yang mengoordinasikan seluruh program, administrasi, keuangan, dan sinergi antar-sekbid OSIS SMK Negeri 2 Bojonegoro.',
    // Angka 6 = jumlah kartu. Tambah pengurus sebagai blok { ... }, di dalam kurung [ ].
    members: isiSlot('osis-inti', 6, [
      {
        id: 'osis-inti-01',
        foto: null,
        nama: 'Arya Uki Rizabekti',
        panggilan: 'Arya',
        jabatan: 'Ketua OSIS',
        kelas: 'XI TKJ 1',
        isPlaceholder: false,
      },
      {
        id: 'osis-inti-02',
        foto: null,
        nama: 'Meliana Putri Dwi Artanti',
        panggilan: 'Meli',
        jabatan: 'Wakil ketua OSIS',
        kelas: 'X TKJ 2',
        isPlaceholder: false,
      },
      {
        id: 'osis-inti-03',
        foto: null,
        nama: 'Gladys Ayu Wulandari',
        panggilan: 'Gladys',
        jabatan: 'Sekertaris OSIS 1',
        kelas: 'XI TKJ 1',
        isPlaceholder: false,
      },
      {
        id: 'osis-inti-04',
        foto: null,
        nama: 'Asyfa Zahra Nesha Affandi',
        panggilan: 'Nesha',
        jabatan: 'Sekertaris OSIS 2',
        kelas: 'X KI',
        isPlaceholder: false,
      },
      {
        id: 'osis-inti-05',
        foto: null,
        nama: 'Laili Batrotim Nafisa',
        panggilan: 'Laili',
        jabatan: 'Bendahara OSIS 1',
        kelas: 'XI DPIB 1',
        isPlaceholder: false,
      },
      {
        id: 'osis-inti-06',
        foto: null,
        nama: 'Dimas Fajar Valentian',
        panggilan: 'Dimas',
        jabatan: 'Bendahara OSIS 2',
        kelas: 'X GMT 2',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-keagamaan',
    code: '01',
    name: 'Sekbid Keagamaan',
    shortName: 'Keagamaan',
    group: 'OSIS',
    description:
      'Membina keimanan, ketakwaan, toleransi antarumat beragama, serta mendukung pelaksanaan kegiatan hari besar keagamaan di lingkungan sekolah.',
   members: isiSlot('sie-keagamaan', 6, [
      {
        id: 'sie-keagamaan-01',
        foto: null,
        nama: 'M. Alan Nur fauzi',
        panggilan: 'Alan',
        jabatan: 'koor sie keagamaan',
        kelas: 'XI TKJ 2',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-budi-pekerti',
    code: '02',
    name: 'Sekbid Budi Pekerti Luhur',
    shortName: 'Budi Pekerti Luhur',
    group: 'OSIS',
    description:
      'Menanamkan nilai etika, tata krama, kedisiplinan, empati, dan budaya saling menghargai dalam kehidupan sehari-hari warga sekolah.',
    members: isiSlot('sie-bupet', 4, [
      {
        id: 'sie-bupet-01',
        foto: null,
        nama: 'Medina Farah Sauzan',
        panggilan: 'Farah',
        jabatan: 'Koor sie budi pekerti',
        kelas: 'XI MEKA',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-wawasan-kebangsaan',
    code: '03',
    name: 'Sekbid Wawasan Kebangsaan',
    shortName: 'Wawasan Kebangsaan',
    group: 'OSIS',
    description:
      'Menumbuhkan semangat cinta tanah air, jiwa nasionalisme, kesiapsiagaan berorganisasi, dan keterlibatan dalam kegiatan peringatan kebangsaan.',
    members: isiSlot('sie-wasbang', 6, [
      {
        id: 'sie-wasbang-01',
        foto: null,
        nama: 'Alfin Firqin Alfafa',
        panggilan: 'Alfin',
        jabatan: 'koor sie wawasan kebangsaan',
        kelas: 'XI TKJ 1',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-olahraga-prestasi',
    code: '04',
    name: 'Sekbid Olahraga dan Prestasi',
    shortName: 'Olahraga & Prestasi',
    group: 'OSIS',
    description:
      'Mewadahi bakat, minat, dan sportivitas siswa di bidang keolahragaan serta mendukung pengembangan potensi prestasi sekolah.',
    members: isiSlot('sie-olahraga', 5, [
      {
        id: 'sie-olahraga-01',
        foto: null,
        nama: 'Achmad Fadli',
        panggilan: 'Fadli',
        jabatan: 'koor sie olahraga',
        kelas: 'XI TKJ 1',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-komunikasi-bahasa',
    code: '05',
    name: 'Sekbid Komunikasi dan Bahasa',
    shortName: 'Komunikasi & Bahasa',
    group: 'OSIS',
    description:
      'Mengembangkan kemampuan komunikasi, public speaking, literasi kebahasaan, dan kelancaran interaksi antar warga sekolah.',
    members: isiSlot('sie-komunikasi', 3, [
      {
        id: 'sie-komunikasi-01',
        foto: null,
        nama: 'Inayah Ramadhania',
        panggilan: 'Inayah',
        jabatan: 'koor sie komunikasi',
        kelas: 'XI TKJ 1',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-sastra-budaya',
    code: '06',
    name: 'Sekbid Sastra & Budaya',
    shortName: 'Sastra & Budaya',
    group: 'OSIS',
    description:
      'Mendorong apresiasi karya sastra, kreativitas menulis, ekspresi literasi, dan ruang berkarya bagi siswa di bidang seni.',
    members: isiSlot('sie-sastra', 5, [
      {
        id: 'sie-sastra-01',
        foto: null,
        nama: 'Ajeng Norma Prasetia',
        panggilan: 'Ajeng',
        jabatan: 'koor sie sastra',
        kelas: 'XI DPIB 1',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-kewirausahaan',
    code: '07',
    name: 'Sekbid Kewirausahaan',
    shortName: 'Kewirausahaan',
    group: 'OSIS',
    description:
      'Menumbuhkan jiwa mandiri, kreativitas usaha, kemampuan kolaborasi ekonomi kreatif, dan keterampilan kewirausahaan siswa/i.',
    members: isiSlot('sie-wirus', 5, [
      {
        id: 'sie-wirus-01',
        foto: null,
        nama: 'Luna Maysa Fidyani',
        panggilan: 'Luna',
        jabatan: 'koor sie wirausaha',
        kelas: 'XI KI',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-kesehatan',
    code: '08',
    name: 'Sekbid Kesehatan',
    shortName: 'Kesehatan',
    group: 'OSIS',
    description:
      'Mendukung kesadaran hidup bersih dan sehat, kesiapsiagaan pertolongan pertama, serta kepedulian terhadap kesehatan jasmani warga sekolah.',
    members: isiSlot('sie-kesehatan', 3, [
      {
        id: 'sie-kesehatan-01',
        foto: null,
        nama: 'Viky Abimayu Putra',
        panggilan: 'Viky',
        jabatan: 'koor sie kesehatan',
        kelas: 'X TKP 2',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-lingkungan-hidup',
    code: '09',
    name: 'Sekbid Lingkungan Hidup',
    shortName: 'Lingkungan Hidup',
    group: 'OSIS',
    description:
      'Menggerakkan kepedulian terhadap kebersihan, penghijauan, pengelolaan lingkungan, dan budaya sekolah yang asri serta berkelanjutan.',
    members: isiSlot('sie-lingdup', 7, [
      {
        id: 'sie-lingdup-01',
        foto: null,
        nama: 'Ryke Atmarita',
        panggilan: 'Ryke',
        jabatan: 'koor sie lingkungan hidup',
        kelas: 'XI DPIB 2',
        isPlaceholder: false,
      },
    ]),
  },
  {
    id: 'sekbid-tik',
    code: '10',
    name: 'Sekbid Teknologi Informasi Komunikasi',
    shortName: 'TIK',
    group: 'OSIS',
    description:
      'Mengelola publikasi digital, dokumentasi kreatif, pengembangan media informasi, dan pemanfaatan teknologi untuk mendukung aktivitas organisasi.',
    members: isiSlot('sie-tik', 5, [
      {
        id: 'sie-tik-01',
        foto: null,
        nama: 'M. Baraka Rodian Nizae',
        panggilan: 'Baraka',
        jabatan: 'koor sie TIK',
        kelas: 'XI TKJ 1',
        isPlaceholder: false,
      },
    ]),
  },
];

/**
 * Struktur MPK SMKN 2 Bojonegoro Periode 2026/2027:
 * 1 Pengurus Inti + 3 Komisi (A: Aspirasi, B: Humas, C: Evaluasi).
 */
export const MPK_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'mpk-pengurus-inti',
    code: 'INTI',
    name: 'Pengurus Inti MPK',
    shortName: 'Pengurus Inti',
    group: 'MPK',
    isCore: true,
    description:
      'Pimpinan inti Majelis Perwakilan Kelas yang mengoordinasikan fungsi legislasi, penampungan aspirasi, dan pengawasan terhadap kinerja OSIS.',
    members: createSilhouetteSlots('mpk-inti', 6),
  },
  {
    id: 'komisi-aspirasi',
    code: 'A',
    name: 'Komisi Aspirasi',
    shortName: 'Komisi A',
    group: 'MPK',
    description:
      'Menghimpun, mendata, dan menyalurkan aspirasi, saran, maupun keluhan seluruh siswa secara terbuka, adil, dan bertanggung jawab.',
    members: createSilhouetteSlots('komisi-aspirasi', 6),
  },
  {
    id: 'komisi-humas',
    code: 'B',
    name: 'Komisi Humas',
    shortName: 'Komisi B',
    group: 'MPK',
    description:
      'Unit yang membantu penyebaran informasi, memperkuat komunikasi dua arah antara MPK, OSIS, kelas, dan warga sekolah.',
    members: createSilhouetteSlots('komisi-humas', 6),
  },
  {
    id: 'komisi-evaluasi',
    code: 'C',
    name: 'Komisi Evaluasi',
    shortName: 'Komisi C',
    group: 'MPK',
    description:
      'Melakukan pemantauan langsung dan evaluasi konstruktif terhadap pelaksanaan kegiatan agar berjalan tertib serta sesuai tujuan organisasi.',
    members: createSilhouetteSlots('komisi-evaluasi', 6),
  },
];

export const ALL_DEPARTMENTS: DepartmentItem[] = [
  ...OSIS_DEPARTMENTS,
  ...MPK_DEPARTMENTS,
];
