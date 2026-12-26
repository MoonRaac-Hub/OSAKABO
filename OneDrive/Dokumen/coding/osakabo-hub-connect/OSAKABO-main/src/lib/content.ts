import { INFORMATION_ITEMS } from '../data/information';

/** Tanggal salah ketik ditampilkan apa adanya, bukan membuat halaman jadi kosong. */
export function formatDateID(dateStr: string, month: 'long' | 'short' = 'long'): string {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month,
    year: 'numeric',
  }).format(date);
}

/** Terbaru di atas, apa pun urutan penulisan di information.ts. */
export const SORTED_INFORMATION = [...INFORMATION_ITEMS].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export const HAS_SAMPLE_INFORMATION = INFORMATION_ITEMS.some((item) => item.isSample);
