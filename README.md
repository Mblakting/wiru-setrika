# Wiru Setrika

**VIBEIT 2026 · Tim Rafa Jaya · SMK Negeri 2 Klaten · 37/37 Automated Tests (8 files) · Code Freeze (main @ 9b1ce53)**

| Tautan cepat | Tujuan |
|---|---|
| **Live App** | [wiru-setrika.vercel.app](https://wiru-setrika.vercel.app/) |
| **Video Demo (YouTube, 3:49)** | [Tonton demo](https://youtu.be/HnngXHtZjfY) |
| **Poster A3 (PDF)** | Tersedia pada lampiran Google Form pengumpulan karya |
| **Repository** | [Mblakting/wiru-setrika](https://github.com/Mblakting/wiru-setrika) |
| **Log VibeCoding** | [Prompt log](docs/vibe-coding/prompt-log.md) · [Iterasi dan bugfix](docs/vibe-coding/iterasi-dan-bugfix.md) · [Pembagian tim](docs/vibe-coding/pembagian-tim.md) |

> *Catatan video:* Video demo (3:49) menampilkan simulasi antarmuka dengan data demo sesaat sebelum patch penutup *code freeze*. Pada rilis final (`main @ 9b1ce53`), bug tampilan badge “Jemputan hari ini”/“Terlewat” pada Panel Mitra (02:36–02:52) telah diperbaiki di commit `247e38a`—kini badge hanya tampil pada status `dipesan`. Seluruh **37/37 automated tests** tersusun dalam **8 file tes** (bukan 5 file seperti tampilan terminal 03:24–03:26).

## Ringkasan

Wiru Setrika adalah landing page dan sistem operasional digital jasa setrika di Desa Senden, Kecamatan Ngawen, Klaten. Aplikasi menampilkan aturan layanan pada nota estimasi, menerima booking berkode, menyediakan tracking publik terbatas, dan membantu staf mengelola status pesanan.

### Masalah yang dijawab

| Kendala usaha setrika rumahan | Jawaban di Wiru Setrika |
|---|---|
| Tarif dan ongkir bisa selisih hitung | Nota Estimasi di depan; server menghitung ulang dengan Zod |
| Pesanan tercecer di chat | Booking berkode dan Panel Mitra dengan status pesanan |
| Kain sensitif berisiko salah perlakuan | Smart Care berbasis aturan; kain sensitif dikonfirmasi ke pemilik |
| Data pelanggan bisa terbuka saat melacak | Lacak pesanan tanpa nama, nomor, atau alamat |

### Coba dalam 30 detik

1. Buka `/` dan coba Nota Estimasi: khusus setrika tanpa cuci; booking divalidasi dengan Zod dan total dihitung ulang di server.
2. Buka `/smart-care`: panduan kain bersifat deterministik dan berbasis aturan perawatan, bukan klaim AI generatif.
3. Buka `/tracking`: tempel kode 8 karakter dari booking Anda (atau buka tautan `#fragment`); fragment dibaca browser dan data kontak tidak dikembalikan API publik.

Panel `/mitra` dilindungi login staf dan RLS Supabase. Panel dapat dilihat pada video demo atau diuji langsung dalam sesi Expo 7 Januari 2027.

## Fitur dan alur sistem

- Nota estimasi untuk layanan, berat/jumlah, metode antar, ongkir, dan perkiraan waktu. Server memvalidasi ulang payload dan menghitung ulang nilai booking.
- Booking berkode; ringkasan nota disiapkan sebagai tautan WhatsApp yang dikirim pengguna atas pilihannya.
- Tracking menampilkan tahap dan estimasi tanpa nama, nomor WhatsApp, alamat, atau catatan booking.
- Smart Care memetakan kain dan kondisi ke saran berbasis aturan; pilihan aman dapat diteruskan ke nota.
- Panel mitra untuk melihat pesanan, mengubah status, dan mengirim pesan status melalui WhatsApp.
- Badge jadwal jemput hanya tampil selama status `dipesan`.

```text
Browser / Next.js App Router
  ├─ data outlet ──────────────────────────────> Supabase
  ├─ booking ─> API server ─> Zod + hitung ulang ─> Supabase
  ├─ tracking ─> API server ─> hasil publik terbatas ─> Supabase
  └─ tautan WhatsApp ─> pengguna meninjau dan mengirim pesan

Panel staf ─> autentikasi dan aksi server ─> Supabase + RLS
```

## Implementasi VibeCoding dan human-in-the-loop

Catatan prompt dan perubahan tersedia di [prompt-log.md](docs/vibe-coding/prompt-log.md) serta [iterasi-dan-bugfix.md](docs/vibe-coding/iterasi-dan-bugfix.md). Lima studi kasus berikut merangkum bukti dari riwayat repository dan log proyek.

| Studi kasus | Temuan | Respons dan bukti |
|---|---|---|
| 1. Logout staf | `<Link>` menuju `/mitra/keluar` dapat memicu GET saat prefetch dan memberi staf pesan `bukan-staf`. | Review manusia mengembalikan tombol keluar staf ke Server Action `signOut`; route tetap untuk sesi non-staf. Commit `c536dd4`. |
| 2. Ongkir dan format jarak | Batas radius serta jarak desimal perlu terbaca konsisten. | Perhitungan tetap di server; angka ditampilkan dengan format lokal. Tes mencakup 10 km, 10,1 km, dan 12 km; riwayat `c0fc9a5`, `f613e7d`, `2685ad5`. |
| 3. Maps, nota, dan paste kode | Tautan Maps belum tampil, nota perlu menyesuaikan viewport, dan input tracking perlu menerima prefiks/URL. | URL Maps divalidasi, nota dirapikan, kode dinormalisasi di browser lalu divalidasi ketat di API. Commit `2685ad5`. |
| 4. Retensi | Janji retensi memerlukan mekanisme pembersihan yang sesuai. | Migration menyediakan fungsi pembersihan booking; jadwal produksi dikonfirmasi lewat audit read-only Claude dan cek dashboard tim, diringkas di bawah. |
| 5. Badge jemput | Audit AI (Claude) pra-submit menemukan badge “Terlewat” masih terbawa sesudah status melewati tahap menunggu jemput. | Tim meninjau dan menguji temuan, lalu membatasi `pickupUrgency` ke status `dipesan`. Commit `247e38a`; status pasca-jemput menyembunyikan badge. |

### Transparansi Penggunaan AI

- **Claude (Anthropic):** membantu implementasi, dokumentasi teknis, dan audit read-only RLS/`search_path`/`pg_cron`; menurut catatan audit dan tim, menemukan bug badge yang diperbaiki di `247e38a`, serta membantu tata letak poster dan mockup 4 perangkat.
- **OpenAI Codex:** membantu scaffolding, refactoring, penyusunan tes otomatis (37/37 pada 8 file), audit kode, dan dokumentasi; jejak kerja dan keputusan dicatat di log VibeCoding.
- **Gemini (Google):** cek kepatuhan E-GuideBook, review visual video/poster, draf deskripsi YouTube, dan perapian awal tata letak poster; tidak menyunting `src/`.
- **Canva:** dipakai untuk menyusun dan mengekspor poster A3 (alat desain, bukan penulis kode).

Arsitektur, aturan bisnis, peninjauan akhir, dan keputusan perubahan dipegang Tim Rafa Jaya: **Rahmad Tegar Yurianto** dan **Raffa Agung Nugroho**. AI membantu pekerjaan; tim meninjau hasil dan bertanggung jawab atas materi yang diserahkan.

## Verifikasi produksi — 30 Desember 2026

Diperiksa 30 Des 2026 (read-only bersama Claude + cek dashboard tim): RLS aktif di 5 tabel (`anon` hanya baca `outlet_settings` & layanan aktif, akses pesanan hanya staf), semua fungsi mengunci `search_path`, signup publik/anonim dimatikan (hanya 2 akun uji tim: 1 staf, 1 non-staf), `pg_cron` 1.6.4 aktif dengan run terakhir `succeeded` (`hapus-booking-lama` harian 02.00 UTC & `hapus-rate-limit` per jam), `/api/health` HTTP 200, dan `/mitra?status=selesai` live terverifikasi tanpa badge urgensi.

## Menjalankan lokal

Gunakan Node.js 20.9 atau lebih baru. Dari root repository:

1. Jalankan `supabase/migrations/0001_init.sql`, lalu `supabase/migrations/0002_wiru_rules.sql`.
2. Siapkan environment lokal mengikuti nama pada `.env.example`; jangan commit nilainya.
3. Jalankan `npm install`, lalu `npm run dev`.

Perintah verifikasi: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Atribusi Teknologi & Pustaka

Paket langsung sesuai `package.json`: Next.js, React/React DOM, TypeScript, Tailwind CSS, Supabase (`@supabase/ssr`, `@supabase/supabase-js`), Zod, Vitest, Lucide React, `server-only`, ESLint, serta font lokal Bricolage Grotesque dan Plus Jakarta Sans. Rincian aset dan lisensi tercantum di [public/ATTRIBUTION.md](public/ATTRIBUTION.md); daftar itu bukan inventaris seluruh dependensi transitif.
