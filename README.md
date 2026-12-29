# Wiru Setrika

Landing page dan sistem operasional digital untuk usaha setrika di Desa Senden, Ngawen, Klaten. Pelanggan dapat melihat tarif, menyusun nota, membuat booking, lalu memantau status pakaian dengan kode.

**Demo:** [wiru-setrika.vercel.app](https://wiru-setrika.vercel.app)

**Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Supabase, Zod, Vitest.

## Latar belakang dan solusi

Pelanggan usaha setrika sering perlu bertanya satu per satu tentang tarif, biaya jemput, dan status pakaian. Rekap pesanan melalui percakapan juga menyita waktu pemilik. Wiru Setrika menampilkan aturan layanan dan estimasi di muka, mengumpulkan detail booking melalui form, serta memberi kode untuk melihat status tanpa membocorkan data kontak pelanggan.

Informasi tarif dan operasional di aplikasi bersumber dari data outlet. Panduan Smart Care memakai aturan perawatan yang ditulis di aplikasi; fitur ini bukan diagnosis otomatis.

## Fitur yang tersedia

- **Nota estimasi dan booking:** pilih layanan, jumlah, dan metode antar; server memvalidasi ulang dan menghitung total sebelum menyimpan pesanan.
- **Alur WhatsApp:** nota dan pembaruan status dirangkai menjadi pesan yang dapat dibuka pengguna di WhatsApp. Pengiriman dilakukan setelah pengguna menekan tautan.
- **Pelacakan berkode:** halaman tracking menampilkan tahap dan estimasi terkait pesanan; tautan hasil dapat dibagikan lewat fitur berbagi perangkat atau disalin. Endpoint publik memilih kolom yang diperlukan dan tidak mengembalikan nama, nomor WhatsApp, alamat, atau catatan.
- **Smart Care:** panduan bahan dan kondisi pakaian dapat memberi pilihan layanan atau mengarahkan pelanggan untuk bertanya kepada pemilik.
- **Panel mitra:** staf masuk untuk melihat dan memperbarui status pesanan. Jadwal jemput aktif menampilkan penanda “Jemputan hari ini” atau “Terlewat” menurut kalender `Asia/Jakarta`.
- **Responsif:** komponen dan navigasi disusun untuk layar kecil maupun desktop.
- **Perlindungan data:** akses Supabase diatur melalui server, validasi payload memakai skema ketat, dan database menggunakan Row-Level Security (RLS). RLS dan konfigurasi produksi harus tetap diuji pada proyek Supabase yang dipakai saat deploy.

## Alur sistem

```text
Browser (Next.js UI)
  ├─ booking → API server → validasi Zod + hitung ulang → Supabase
  ├─ tracking → API server → pilih data publik terbatas → Supabase
  └─ tautan WhatsApp → pengguna meninjau dan mengirim pesan

Panel staf → autentikasi server → API Supabase dengan hak akses yang sesuai
```

WhatsApp bukan penyimpanan booking di aplikasi; tautannya menyiapkan pesan agar pengguna dapat mengirimkannya sendiri.

## Menjalankan secara lokal

Gunakan Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buat `.env.local` berdasarkan `.env.example`. Nama environment variable yang digunakan aplikasi:

| Variabel | Kegunaan |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL proyek Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key untuk akses publik terkontrol |
| `SUPABASE_SECRET_KEY` | Kunci server untuk operasi yang memerlukan hak istimewa |
| `RATE_LIMIT_SALT` | Salt server untuk identitas rate limit; wajib di production |
| `NEXT_PUBLIC_SITE_URL` | URL situs untuk metadata, sitemap, dan tautan publik; dapat digantikan URL deployment Vercel |

Jangan masukkan nilai secret ke source control atau variabel berawalan `NEXT_PUBLIC_`. Booking, login staf, dan data outlet memerlukan proyek Supabase yang terkonfigurasi.

Perintah proyek:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

## Implementasi VibeCoding dan kendali manusia

Catatan [prompt dan keputusan implementasi](docs/vibe-coding/prompt-log.md) serta [iterasi dan bugfix](docs/vibe-coding/iterasi-dan-bugfix.md) mendokumentasikan penggunaan AI untuk scaffolding, refactoring, debugging, dan audit. Git history dan catatan proyek mencantumkan Claude dan Codex sebagai alat bantu. AI membantu mengeksplorasi serta menerapkan perubahan; keputusan aturan usaha, arsitektur, privasi, dan desain tetap ditinjau anggota tim.

Contoh human-in-the-loop yang tercatat: review pre-merge menemukan risiko logout akibat `<Link>` menuju `/mitra/keluar`; tim mengembalikan tombol Keluar staf ke Server Action `signOut` dan mempertahankan route itu untuk mengakhiri sesi non-staf dari guard server. Payload booking dan tracking divalidasi ulang oleh Zod di server dengan skema ketat, sementara migration menerapkan RLS pada tabel Supabase. Iterasi juga mencatat tes kontrak, pemeriksaan rahasia, serta atribusi lisensi aset dan dependensi. Hasil otomatis diperiksa sebelum perubahan diterima; laporan tes lokal tidak dipakai sebagai klaim uji produksi.

## Tim

**Rahmad Tegar Yurianto** dan **Raffa Agung Nugroho** — SMKN 2 Klaten.

- Nama tim resmi: [lengkapi sebelum submit]
- Poster PDF: [tautan poster]
- Video demo YouTube: [URL video]

## Lisensi dan atribusi

Ikon `public/icon.svg` dan `src/app/favicon.ico` dibuat khusus untuk proyek ini. Font lokal Bricolage Grotesque dan Plus Jakarta Sans menggunakan SIL Open Font License 1.1. Lucide menggunakan ISC. Next.js, React, Supabase JS/SSR, Zod, `server-only`, dan Tailwind CSS menyatakan lisensi MIT; TypeScript menyatakan Apache-2.0. Daftar paket langsung dan penggunaan aset tercatat di [`public/ATTRIBUTION.md`](public/ATTRIBUTION.md). Daftar itu bukan inventaris lengkap lisensi dependensi transitif; rujuk berkas lisensi upstream saat versi paket diperbarui.
