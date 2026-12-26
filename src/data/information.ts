import type { CategoryMeta, InformationCategory, InformationItem } from '../types';

export const INFORMATION_CATEGORIES: Record<InformationCategory, CategoryMeta> = {
  'event-agenda': {
    id: 'event-agenda',
    label: 'Event & Agenda',
    shortLabel: 'Event',
    description: 'Jadwal kegiatan, agenda bersama, dan rencana acara siswa.',
    color: '#FACC15',
    softBg: 'rgba(250, 204, 21, 0.12)',
    border: 'rgba(250, 204, 21, 0.34)',
    text: '#FDE047',
  },
  'info-kelas': {
    id: 'info-kelas',
    label: 'Informasi Kelas',
    shortLabel: 'Kelas',
    description: 'Koordinasi perwakilan kelas, teknis ruangan, dan kebutuhan kelas.',
    color: '#38BDF8',
    softBg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.34)',
    text: '#7DD3FC',
  },
  'pengumuman-sekolah': {
    id: 'pengumuman-sekolah',
    label: 'Pengumuman Sekolah',
    shortLabel: 'Sekolah',
    description: 'Informasi umum lingkungan sekolah dan edaran resmi sekolah.',
    color: '#4ADE80',
    softBg: 'rgba(74, 222, 128, 0.12)',
    border: 'rgba(74, 222, 128, 0.34)',
    text: '#86EFAC',
  },
  'info-organisasi': {
    id: 'info-organisasi',
    label: 'Informasi Organisasi',
    shortLabel: 'Organisasi',
    description: 'Pembaruan internal, koordinasi pengurus, dan kanal resmi OSAKABO.',
    color: '#C084FC',
    softBg: 'rgba(192, 132, 252, 0.12)',
    border: 'rgba(192, 132, 252, 0.34)',
    text: '#D8B4FE',
  },
};

export const INFORMATION_CATEGORY_LIST: CategoryMeta[] = [
  INFORMATION_CATEGORIES['event-agenda'],
  INFORMATION_CATEGORIES['info-kelas'],
  INFORMATION_CATEGORIES['pengumuman-sekolah'],
  INFORMATION_CATEGORIES['info-organisasi'],
];

/**
 * PENGUMUMAN RESMI. Tambahkan objek baru di dalam kurung [ ] di bawah.
 * Urutan penulisan bebas: yang `publishedAt` paling baru tampil paling atas.
 *
 * TEMPLATE (salin, lalu isi; hapus tanda // di depan baris-barisnya):
 *
 * {
 *   id: 'info-2027-001',          // unik, jangan dipakai dua kali
 *   slug: 'rapat-perwakilan-kelas', // huruf kecil dan tanda hubung saja
 *   title: 'Rapat Perwakilan Kelas',
 *   category: 'info-kelas',       // event-agenda | info-kelas | pengumuman-sekolah | info-organisasi
 *   publishedAt: '2027-01-12',    // format WAJIB: tahun-bulan-tanggal
 *   eventDate: '2027-01-15',      // opsional
 *   status: 'mendatang',          // 'mendatang' atau 'berlalu'
 *   source: 'MPK SMKN 2 Bojonegoro',
 *   summary: 'Rapat perwakilan kelas hari Jumat.',
 *   content: ['Paragraf pertama.', 'Paragraf kedua.'],
 *   isSample: false,
 *   isImportant: true,          // opsional: jadi sorotan
 *   image: '/assets/informasi/rapat.webp', // opsional: foto kecil
 *   icon: 'rapat',              // opsional: dipakai bila tanpa foto
 * },
 *
 * PILIHAN icon: kalender, jam, lokasi, lonceng, pengumuman, penting, dokumen, rapat,
 * anggota, bendera, pemilihan, bintang, sekolah, buku, kelulusan, piala, olahraga,
 * musik, seni, kamera, ibadah, kesehatan, lingkungan, komputer, usaha.
 */
export const INFORMATION_ITEMS: InformationItem[] = [
  {
    id: 'info-2027-001',
    slug: 'peringatan-hari-besar',
    title: 'Peringatan hari besar',
    category: 'event-agenda',
    publishedAt: '2000-10-29',
    eventDate: '1968-04-07',
    status: 'berlalu',
    source: 'Admin komunitas Szerax',
    summary: 'Rapat anggota StarMain abad lalu.',
    content: ['Paragraf pertama.', 'Paragraf kedua.'],
    isSample: true,
    isImportant: true, 
    icon: 'komputer',
  },
];
