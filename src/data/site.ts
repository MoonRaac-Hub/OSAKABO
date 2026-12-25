import type { NavItem } from '../types';

export const SITE_CONFIG = {
  name: 'OSAKABO',
  subtitle: 'Hub & Connect',
  fullName: 'OSAKABO — Hub & Connect',
  organization: 'OSIS & MPK SMK Negeri 2 Bojonegoro',
  shortOrg: 'OSIS & MPK • SMKN 2 BOJONEGORO',
  school: 'SMK Negeri 2 Bojonegoro',
  period: '2026/2027',
  theme: 'Semangat Membara',
  heroDescription:
    'Mengenal lebih dekat, terhubung lebih erat, dan tumbuh bersama.',
  heroMotto: ['SATU ORGANISASI.', 'SATU KONEKSI.', 'SATU TUJUAN.'],
  copyright: '© 2026–2027 OSAKABO • OSIS & MPK SMK Negeri 2 Bojonegoro.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang', to: '/tentang' },
  { label: 'Pusat Informasi', shortLabel: 'Info', to: '/informasi' },
  { label: 'Dokumentasi', to: '/dokumentasi' },
  { label: 'Kontak', to: '/kontak' },
];

export const OFFICIAL_LOGOS = {
  osakabo: {
    src: '/assets/logos/osakabo-logo.png',
    width: 218,
    height: 256,
    alt: 'Logo Resmi OSAKABO',
    label: 'OSAKABO',
  },
  jatim: {
    src: '/assets/logos/jatim-logo.png',
    width: 182,
    height: 256,
    alt: 'Logo Resmi Provinsi Jawa Timur',
    label: 'Provinsi Jawa Timur',
  },
  smkn2: {
    src: '/assets/logos/smkn2-logo.png',
    width: 184,
    height: 225,
    alt: 'Logo Resmi SMK Negeri 2 Bojonegoro',
    label: 'SMKN 2 Bojonegoro',
  },
  osis: {
    src: '/assets/logos/osis-logo.png',
    width: 216,
    height: 256,
    alt: 'Logo Resmi OSIS',
    label: 'OSIS',
  },
  mpk: {
    src: '/assets/logos/mpk-logo.png',
    width: 246,
    height: 256,
    alt: 'Logo Resmi MPK SMK Negeri 2 Bojonegoro',
    label: 'MPK SMKN 2 Bojonegoro',
  },
  osisPill: {
    src: '/assets/logos/osis-pill-badge.png',
    width: 600,
    height: 170,
    alt: 'Badge Resmi OSIS SMKN 2 Bojonegoro',
    label: 'OSIS SMKN 2 Bojonegoro',
  },
} as const;

export const CONTACT_LINKS = {
  instagram: {
    platform: 'Instagram',
    handle: '@osakabo_stembo',
    url: 'https://www.instagram.com/osakabo_stembo',
    description:
      'Kanal utama untuk publikasi kegiatan, informasi singkat, pengumuman visual, dan pesan langsung (DM).',
  },
  tiktok: {
    platform: 'TikTok',
    handle: '@osakabostembo_',
    url: 'https://www.tiktok.com/@osakabostembo_',
    description:
      'Rekap video kegiatan sekolah, konten kreatif siswa, dan sorotan momen OSAKABO periode 2026/2027.',
  },
  email: {
    platform: 'Email Resmi',
    handle: 'osakabostembo73@gmail.com',
    url: 'mailto:osakabostembo73@gmail.com',
    description:
      'Jalur korespondensi resmi untuk keperluan surat-menyurat, kolaborasi eksternal, maupun penyampaian berkas.',
  },
  website: {
    platform: 'Website Sekolah',
    handle: 'smkn2bojonegoro.sch.id',
    url: 'https://smkn2bojonegoro.sch.id',
    description:
      'Portal informasi resmi SMK Negeri 2 Bojonegoro terkait profil sekolah, jurusan, dan berita akademik.',
  },
} as const;

export const ABOUT_STATS = [
  {
    value: '2',
    label: 'Organisasi',
    sublabel: 'OSIS & MPK',
  },
  {
    value: '1',
    label: 'Tujuan',
    sublabel: 'Bersama',
  },
  {
    value: '∞',
    label: 'Semangat',
    sublabel: 'Tanpa Batas',
    isOrange: true,
  },
] as const;
