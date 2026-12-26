import type { DocumentationActivity, DocumentationCategory } from '../types';

/** Urutan tombol kategori di halaman Dokumentasi. */
export const DOCUMENTATION_CATEGORIES: DocumentationCategory[] = [
  'Kegiatan Sekolah',
  'Hari Besar',
  'Keagamaan',
  'Olahraga & Seni',
  'Organisasi',
  'Lainnya',
];

interface Kegiatan {
  title: string;
  date: string;
  /** Pilih salah satu dari DOCUMENTATION_CATEGORIES. Jika kosong: "Lainnya". */
  category?: DocumentationCategory;
  shortDescription: string;
  thumbnailUrl?: string;
  photos?: DocumentationActivity['photos'];
  driveUrl?: string;
}

/**
 * ISI KEGIATAN ASLI DI SINI. Angka di depan = nomor slot (1 sampai 16).
 * Slot yang tidak ditulis otomatis disembunyikan dari website.
 *
 * Contoh:
 *   1: {
 *     title: 'Nama Kegiatan',
 *     date: '15 Januari 2027',
 *     category: 'Kegiatan Sekolah', // atau 'Hari Besar', 'Keagamaan', 'Olahraga & Seni', 'Organisasi'
 *     shortDescription: 'Ringkasan 1-2 kalimat.',
 *     thumbnailUrl: '/assets/dokumentasi/kegiatan-01/cover.jpg',
 *     photos: [{ url: '/assets/dokumentasi/kegiatan-01/01.jpg', caption: 'Keterangan' }],
 *     driveUrl: 'https://drive.google.com/drive/folders/ID_FOLDER',
 *   },
 */
const KEGIATAN: Record<number, Kegiatan> = {
  1: {
    title: 'GEMILANG 2026',
    date: '25 November 2026',
    category: 'Kegiatan Sekolah',
    shortDescription: 'Gabungan acara peringatan Hari Guru Nasional, pemilihan Ketua OSIS, dan kokurikuler.',
    thumbnailUrl: '/assets/dokumentasi/kegiatan-01/cover.jpg',
    photos: [
      { url: '/assets/dokumentasi/kegiatan-01/01.jpg', caption: 'Penampilan tari' },
      { url: '/assets/dokumentasi/kegiatan-01/02.jpg', caption: 'Foto bersama di lapangan' },
      { url: '/assets/dokumentasi/kegiatan-01/03.jpg', caption: 'Pameran poster demokrasi' },
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1nJ1ELJz2gLjFczFTAPkoj5jwJZyEeZrL',
  },
};

const TOTAL_SLOT = 16;

const ALL_SLOTS: DocumentationActivity[] = Array.from(
  { length: TOTAL_SLOT },
  (_, index) => {
    const slotNumber = index + 1;
    const padded = String(slotNumber).padStart(2, '0');
    const data = KEGIATAN[slotNumber] as Kegiatan | undefined;
    return {
      id: `doc-slot-${padded}`,
      slug: `slot-kegiatan-${padded}`,
      slotNumber,
      title: `Slot Kegiatan ${padded}`,
      date: 'Tanggal belum diisi',
      category: 'Lainnya' as DocumentationCategory,
      shortDescription: 'Dokumentasi kegiatan ini akan diunggah setelah tersedia.',
      thumbnailUrl: null,
      photos: [],
      driveUrl: '',
      ...data,
      isPlaceholder: !data,
    };
  },
);

/** Hanya kegiatan yang sudah diisi di KEGIATAN yang tampil di website. */
export const DOCUMENTATION_ACTIVITIES: DocumentationActivity[] = ALL_SLOTS.filter(
  (activity) => !activity.isPlaceholder,
);
