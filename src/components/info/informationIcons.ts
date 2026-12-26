import {
  Bell, BookOpen, Briefcase, Calendar, Camera, Clock, Dumbbell, FileText, Flag, GraduationCap,
  HeartPulse, Leaf, MapPin, Megaphone, MessagesSquare, Monitor, Moon, Music, Palette, School,
  Star, TriangleAlert, Trophy, Users, Vote, type LucideIcon,
} from 'lucide-react';
import type { InformationCategory, InformationIconName } from '../../types';

export const INFORMATION_ICONS: Record<InformationIconName, LucideIcon> = {
  kalender: Calendar,
  jam: Clock,
  lokasi: MapPin,
  lonceng: Bell,
  pengumuman: Megaphone,
  penting: TriangleAlert,
  dokumen: FileText,
  rapat: MessagesSquare,
  anggota: Users,
  bendera: Flag,
  pemilihan: Vote,
  bintang: Star,
  sekolah: School,
  buku: BookOpen,
  kelulusan: GraduationCap,
  piala: Trophy,
  olahraga: Dumbbell,
  musik: Music,
  seni: Palette,
  kamera: Camera,
  ibadah: Moon,
  kesehatan: HeartPulse,
  lingkungan: Leaf,
  komputer: Monitor,
  usaha: Briefcase,
};

const DEFAULT_BY_CATEGORY: Record<InformationCategory, InformationIconName> = {
  'event-agenda': 'kalender',
  'info-kelas': 'anggota',
  'pengumuman-sekolah': 'pengumuman',
  'info-organisasi': 'bendera',
};

/** Nama ikon yang salah ketik jatuh ke ikon bawaan kategori, tidak menggagalkan build. */
export function resolveInformationIcon(icon: string | undefined, category: InformationCategory) {
  const name =
    icon && Object.hasOwn(INFORMATION_ICONS, icon)
      ? (icon as InformationIconName)
      : DEFAULT_BY_CATEGORY[category];
  return INFORMATION_ICONS[name];
}
