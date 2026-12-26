export type OrganizationGroup = 'OSIS' | 'MPK';

export type InformationCategory =
  | 'event-agenda'
  | 'info-kelas'
  | 'pengumuman-sekolah'
  | 'info-organisasi';

export type InformationIconName =
  | 'kalender' | 'jam' | 'lokasi' | 'lonceng' | 'pengumuman' | 'penting' | 'dokumen' | 'rapat'
  | 'anggota' | 'bendera' | 'pemilihan' | 'bintang' | 'sekolah' | 'buku' | 'kelulusan' | 'piala'
  | 'olahraga' | 'musik' | 'seni' | 'kamera' | 'ibadah' | 'kesehatan' | 'lingkungan' | 'komputer'
  | 'usaha';

export type InformationStatus = 'mendatang' | 'berlalu' | 'berlangsung';

export interface MemberItem {
  id: string;
  /** Path gambar relatif ke /public (contoh: '/assets/pengurus/osis-ketua.jpg'). Biarkan null untuk menampilkan siluet. */
  foto: string | null;
  nama: string;
  panggilan: string;
  jabatan: string;
  kelas: string;
  isPlaceholder?: boolean;
}

export interface DepartmentItem {
  id: string;
  code: string;
  name: string;
  shortName: string;
  group: OrganizationGroup;
  isCore?: boolean;
  description: string;
  members: MemberItem[];
}

export interface VisionMissionEntry {
  group: OrganizationGroup;
  label: string;
  sourceNote: string;
  visi: string;
  misi: string[];
}

export interface CategoryMeta {
  id: InformationCategory;
  label: string;
  shortLabel: string;
  description: string;
  color: string;
  softBg: string;
  border: string;
  text: string;
}

export interface InformationAttachment {
  label: string;
  url: string;
  type: 'pdf' | 'link' | 'image';
}

/** Format wajib: 'YYYY-MM-DD', contoh '2027-01-12'. */
export type IsoDate = `${number}-${number}-${number}`;

export interface InformationItem {
  id: string;
  slug: string;
  title: string;
  category: InformationCategory;
  publishedAt: IsoDate;
  eventDate?: IsoDate;
  status?: InformationStatus;
  source: string;
  summary: string;
  content: string[];
  isImportant?: boolean;
  /** Foto kecil, contoh '/assets/informasi/rapat.webp'. Kosong: tampil ikon. */
  image?: string;
  /** Pilihan ikon bila tanpa foto. Kosong: ikon mengikuti kategori. */
  icon?: InformationIconName | (string & {});
  /** Wajib true untuk data contoh agar UI selalu menampilkan penanda jelas. */
  isSample: boolean;
  attachments?: InformationAttachment[];
}

export type DocumentationCategory =
  | 'Kegiatan Sekolah'
  | 'Hari Besar'
  | 'Keagamaan'
  | 'Olahraga & Seni'
  | 'Organisasi'
  | 'Lainnya';

export interface DocumentationPhoto {
  url: string;
  caption?: string;
}

export interface DocumentationActivity {
  id: string;
  slug: string;
  slotNumber: number;
  title: string;
  date: string;
  category: DocumentationCategory;
  shortDescription: string;
  /** Path ke thumbnail utama (contoh: '/assets/dokumentasi/kegiatan-01/cover.jpg'). */
  thumbnailUrl: string | null;
  /** Beberapa foto pilihan saja. Foto lengkap tetap disimpan di Google Drive. */
  photos: DocumentationPhoto[];
  /** URL album Google Drive lengkap. Kosongkan jika album belum tersedia. */
  driveUrl: string;
  isPlaceholder: boolean;
}

export interface NavItem {
  label: string;
  /** Label pendek untuk navigasi bawah di HP. */
  shortLabel?: string;
  to: string;
}
