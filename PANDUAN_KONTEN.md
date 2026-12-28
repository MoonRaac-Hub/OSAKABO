# Panduan Pengelolaan Konten — OSAKABO Hub & Connect (2026/2027)

Panduan ini ditulis agar pengelola OSIS & MPK SMK Negeri 2 Bojonegoro dapat memperbarui isi website **tanpa harus mengubah desain maupun kode tampilan**.

---

## Ringkasan Berkas Data Utama

Seluruh data terpisah rapi dari tampilan di dalam folder `src/data/`:

| Berkas | Isi yang Bisa Diubah |
| --- | --- |
| `src/data/site.ts` | Nama website, periode, tema, motto hero, URL Instagram/TikTok/Email/Sekolah, daftar navigasi, statistik |
| `src/data/visionMission.ts` | Teks resmi Visi & Misi OSIS (PILKETOS 26/27) dan MPK (tanpa bagian program kerja) |
| `src/data/organization.ts` | Data **Pengurus Inti OSIS**, **10 Sekbid**, **Pengurus Inti MPK**, dan **3 Komisi** (saat ini 6 siluet per divisi) |
| `src/data/information.ts` | Pengumuman, agenda, informasi kelas, dan informasi organisasi (termasuk lampiran & status) |
| `src/data/documentation.ts` | **16 slot dokumentasi kegiatan**, thumbnail utama, foto pilihan, dan tautan album Google Drive |

---

## 1. Mengganti Siluet & Data Pengurus

1. Siapkan foto pengurus dengan rasio **3:4 (potret)** agar tidak terpotong berlebihan (ukuran ideal 600×800 px, format `.webp` atau `.jpg`, maksimal ~150 KB per foto).
2. Simpan foto ke dalam folder:
   ```
   public/assets/pengurus/
   ```
   Contoh penamaan yang rapi: `osis-inti-01.jpg`, `sekbid-tik-01.jpg`, `komisi-a-01.jpg`.
3. Buka `src/data/organization.ts`, cari divisinya, lalu pakai `isiSlot`:

```ts
members: isiSlot('sekbid-tik', 6, [   // 6 = jumlah kartu yang tampil
  {
    id: 'sekbid-tik-01',              // harus beda untuk tiap orang
    foto: '/assets/pengurus/sekbid-tik-01.jpg', // isi null jika belum ada foto
    nama: 'Nama Lengkap',
    panggilan: 'Panggilan',
    jabatan: 'Koordinator',
    kelas: 'XI Jurusan 1',
    isPlaceholder: false,
  },
]),
```

- **Menambah atau mengurangi slot:** ubah angka `6`. Orang yang sudah diisi selalu tampil; sisanya siluet.
- **Divisi yang belum diisi** tertulis `createSilhouetteSlots('...', 6)`. Angka `6` di situ juga jumlah slotnya.

> **Catatan Privasi:** Cukup cantumkan **foto, nama, panggilan, jabatan, dan kelas**. Hindari mencantumkan nomor telepon pribadi, alamat rumah, NISN, atau data sensitif lainnya.

### Mengubah Urutan Sekbid / Komisi
Cukup pindahkan posisi objek di array `OSIS_DEPARTMENTS` atau `MPK_DEPARTMENTS`, lalu sesuaikan nilai `code` (misalnya `'01'` sampai `'10'`).

---

## 2. Mengisi 16 Slot Dokumentasi Kegiatan

Website ini hanya menampilkan **thumbnail utama** dan **3–6 foto pilihan**. Seluruh album resolusi penuh disimpan di **Google Drive** agar hosting Vercel versi gratis tetap cepat dan ringan.

1. Buat folder baru untuk setiap kegiatan di:
   ```
   public/assets/dokumentasi/kegiatan-01/
   ```
2. Letakkan thumbnail utama (`cover.jpg`, rasio **16:9**) dan beberapa foto pilihan (`01.jpg`, `02.jpg`, `03.jpg`). Kompres gambar terlebih dahulu (mis. menggunakan Squoosh / TinyPNG) agar di bawah 250 KB.
3. Buka `src/data/documentation.ts`, cari `const KEGIATAN`, lalu isi di dalam kurung kurawal. Angka di depan adalah nomor slot (1–16):

```ts
const KEGIATAN: Record<number, Kegiatan> = {
  1: {
    title: 'Nama Kegiatan Resmi',
    date: '15 Januari 2027',
    category: 'Kegiatan Sekolah',
    shortDescription: 'Ringkasan singkat dalam 1–2 kalimat.',
    thumbnailUrl: '/assets/dokumentasi/kegiatan-01/cover.jpg',
    photos: [
      { url: '/assets/dokumentasi/kegiatan-01/01.jpg', caption: 'Keterangan foto' },
      { url: '/assets/dokumentasi/kegiatan-01/02.jpg' },
    ],
    driveUrl: 'https://drive.google.com/drive/folders/ID_FOLDER_ALBUM_ANDA',
  },
};
```

`category` menentukan pengelompokan di halaman Dokumentasi. Tulis persis salah satu: `'Kegiatan Sekolah'`, `'Hari Besar'`, `'Keagamaan'`, `'Olahraga & Seni'`, `'Organisasi'`, atau `'Lainnya'` (dipakai otomatis jika baris ini tidak ditulis). Tombol kategori yang belum punya kegiatan tersembunyi sendiri, dan kotak pencarian mencocokkan judul, tanggal, ringkasan, serta kategori.

> **Penting:** Pastikan pengaturan berbagi folder Google Drive disetel ke **"Siapa saja yang memiliki link — Pelihat (Viewer)"**. Setelah `driveUrl` diisi, tombol **"Lihat Album Lengkap"** di halaman detail akan aktif otomatis.

---

## 3. Memperbarui Pusat Informasi

1. Buka `src/data/information.ts`.
2. Hapus atau ganti entri contoh (yang memiliki `isSample: true`).
3. Tambahkan pengumuman resmi ke dalam array `INFORMATION_ITEMS`. Urutan penulisan bebas: website otomatis menampilkan yang `publishedAt`-nya paling baru di atas. Tanggal wajib ditulis `YYYY-MM-DD`:

```ts
{
  id: 'info-2027-01',
  slug: 'judul-ringkas-pengumuman',
  title: 'Judul Resmi Pengumuman',
  category: 'event-agenda', // pilih: 'event-agenda' | 'info-kelas' | 'pengumuman-sekolah' | 'info-organisasi'
  publishedAt: '2027-01-12', // format YYYY-MM-DD
  eventDate: '2027-01-25',   // opsional
  status: 'mendatang',       // opsional: 'mendatang' | 'berlangsung' | 'berlalu'
  source: 'OSIS SMKN 2 Bojonegoro',
  summary: 'Ringkasan satu sampai dua kalimat untuk daftar berita.',
  content: [
    'Paragraf pertama isi pengumuman.',
    'Paragraf kedua isi pengumuman.',
  ],
  isImportant: true,         // true jika ingin ditampilkan di Sorotan Atas
  isSample: false,           // WAJIB false untuk pengumuman resmi
  image: '/assets/informasi/rapat.webp', // opsional: foto kecil di kartu
  icon: 'rapat',             // opsional: ikon bila tanpa foto
  attachments: [             // opsional
    {
      label: 'Unduh Surat Edaran',
      url: 'https://drive.google.com/...',
      type: 'pdf',
    },
  ],
}
```

### Foto dan ikon

- **Foto:** simpan di `public/assets/informasi/` (1200×675, `.webp`/`.jpg`, maks 200 KB), lalu isi `image`.
- **Ikon:** dipakai bila tidak ada foto. Pilih salah satu: `kalender`, `jam`, `lokasi`, `lonceng`, `pengumuman`, `penting`, `dokumen`, `rapat`, `anggota`, `bendera`, `pemilihan`, `bintang`, `sekolah`, `buku`, `kelulusan`, `piala`, `olahraga`, `musik`, `seni`, `kamera`, `ibadah`, `kesehatan`, `lingkungan`, `komputer`, `usaha`.
- Kalau `icon` kosong atau salah ketik, ikon mengikuti kategori.

Kode warna kategori diatur otomatis:
- **Yellow (`event-agenda`)**: Event & Agenda
- **Blue (`info-kelas`)**: Informasi Kelas
- **Green (`pengumuman-sekolah`)**: Pengumuman Sekolah
- **Purple (`info-organisasi`)**: Informasi Organisasi

---

## 4. Memperbarui Kontak, Media Sosial, dan Logo

- **Tautan Instagram, TikTok, Email, Website Sekolah:** edit `CONTACT_LINKS` di `src/data/site.ts`.
- **Logo Resmi:** ganti file di `public/assets/logos/` dengan nama yang sama (`osakabo-logo.png`, `jatim-logo.png`, `smkn2-logo.png`, `osis-logo.png`, `mpk-logo.png`).

---

## 5. Menjalankan Secara Lokal

```bash
npm install
npm run dev      # Mode pengembangan lokal
npm run build    # Build produksi (folder dist/)
npm run preview  # Pratinjau hasil build produksi
```

---

## 6. Deploy ke Vercel (Versi Gratis)

Project ini sudah dilengkapi berkas `vercel.json` sehingga navigasi halaman (refresh di `/tentang`, `/informasi/...`, `/dokumentasi/...`) langsung berjalan lancar tanpa error 404.

1. Buat repository baru di GitHub dan unggah seluruh isi folder `osakabo-hub-connect`.
2. Buka [vercel.com](https://vercel.com), masuk dengan akun GitHub, lalu klik **Add New → Project**.
3. Pilih repository website OSAKABO.
4. Pastikan pengaturan build otomatis terdeteksi:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Klik **Deploy**. Setiap kali kamu melakukan `git push` pembaruan data ke GitHub, Vercel akan otomatis memperbarui website secara gratis.


> Pengunjung melihat gambar baru paling lambat sekitar 1 jam setelah deploy (pengaturan cache di `vercel.json`). Jika ingin langsung berubah, pakai nama file baru.
