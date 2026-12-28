# Wiru Setrika

Landing page dan alur booking untuk jasa setrika rumahan di Kecamatan Ngawen, Klaten. Proyek ini disiapkan untuk **VibeIT 2026 â€” Vibe Coding Landing Page UMKM, Informatics Expo UII**. â€œWiruâ€ berarti lipatan rapi pada kain jarik.

## Demo dan status

- Situs produksi: [https://wiru-setrika.vercel.app/](https://wiru-setrika.vercel.app/) (GET diperiksa 28 Desember 2026; perubahan repo setelah deployment belum tentu tampil di situs ini)
- Video YouTube: **BELUM DIUNGGAH / URL BELUM TERSEDIA**
- Repositori: [Mblakting/wiru-setrika](https://github.com/Mblakting/wiru-setrika)
### Status uji branch redesign

- Sebelum integrasi, branch `main` tercatat memiliki 25 tes unit lulus pada pemeriksaan lokal 28 Desember 2026; GET produksi yang tercatat hanya memeriksa respons halaman dan endpoint, bukan alur booking atau login.
- Branch `feat/merge-redesign` saat ini lulus lint, typecheck, 25 tes unit pada 5 file, dan build lokal. Browser lokal hanya dapat memeriksa halaman login tanpa konfigurasi data usaha; beranda, tracking, dan Smart Care menampilkan keadaan gagal memuat tarif karena layanan Supabase lokal tidak tersedia.
- Perubahan branch ini belum masuk `main` dan belum dideploy. Setelah merge dan deploy, ulangi `verify-prod.ps1`, alur booking/nota WA, tracking di HP asli, login staf dan penolakan non-staf, pemeriksaan retensi `pg_cron`, serta Lighthouse Mobile. Jangan menyebut hasil tersebut lulus sebelum dijalankan.

Catatan usaha di [`docs/riset/wawancara.md`](docs/riset/wawancara.md) menyebut jasa setrika saja dengan tarif Rp4.000/kg dan area seluruh Klaten. Hubungan narasumber dengan tim dan beberapa aturan operasional belum dikonfirmasi langsung oleh pemilik. Pertanyaan pelanggan yang sering muncul masih hipotesis.

## Fitur

- Kalkulator nota sebelum antar: minimum 3 kg, perkiraan 3 jam/kg, proses pukul 07.00â€“19.00, order diterima kapan saja.
- Ongkir antar-jemput gratis sampai 10 km; selebihnya Rp1.000 per km lebih, dibulatkan ke atas. **Rumus ini keputusan tim dan BELUM DIKONFIRMASI pemilik.**
- Booking dengan kode acak 8 karakter; harga, jadwal, dan ongkir dihitung ulang di server.
- Pelacakan melalui `/tracking#KODE`. Kode berada di fragment URL sehingga tidak ikut dikirim saat halaman diminta; respons publik tidak berisi nama, WA, alamat, atau catatan pelanggan.
- `/smart-care`: panduan bahan berbasis aturan, bukan model AI atau diagnosis profesional.
- `/mitra`: panel staf dengan Supabase Auth dan RLS; perubahan status dibatasi satu tahap dan dicatat.

## Arsitektur dan keamanan

```mermaid
flowchart LR
  C[Pelanggan] --> W[Next.js]
  W -->|data outlet, publishable key| DB[(Supabase Postgres + RLS)]
  W -->|booking, track; secret hanya server| DB
  S[Staf] -->|Supabase Auth| W
  W -->|sesi staf + RLS| DB
  C -. nota yang dibagikan .-> WA[WhatsApp]
```

| Tabel | Anon | User non-staf | Staf | Server admin |
|---|---|---|---|---|
| `outlet_settings` | Baca | Baca | Baca | Akses server |
| `services` | Baca yang aktif | Baca yang aktif | Baca yang aktif | Akses server |
| `bookings` | Tidak ada baris | Tidak ada baris | Baca; ubah `status` dan `status_note` | Akses server |
| `booking_status_logs` | Tidak ada baris | Tidak ada baris | Baca | Akses server |
| `rate_limits` | Tidak ada akses | Tidak ada akses | Tidak ada akses | Akses server |

Tabel sensitif memakai RLS. Pelacakan server memilih kolom publik tertentu. Route menolak origin lintas situs, membatasi request, dan tidak mengembalikan detail SQL. Header keamanan memasang CSP yang mengizinkan Supabase hanya dari origin konfigurasi, dengan inline script/style yang dipakai Next.js.

### Aturan Smart Care

| Input | Saran aplikasi |
|---|---|
| Sutra, brokat, atau kain tipis | Tanyakan dulu lewat WA |
| Sprei atau sarung bantal | Tanyakan dulu lewat WA |
| Pakaian pesta atau berpayet | Tanyakan dulu lewat WA |
| Katun, batik, jeans dengan kondisi lain | Setrika kiloan dan tips sesuai jawaban |

Saran umum ini tidak menggantikan label perawatan pakaian atau konfirmasi penyedia jasa.

## Menjalankan lokal

1. Jalankan SQL berurutan: `supabase/migrations/0001_init.sql`, `0002_wiru_rules.sql`, lalu `supabase/seed.prod.sql`. Seed dev hanya untuk data contoh.
2. Salin `.env.example` menjadi `.env.local`, lalu isi key yang dibutuhkan secara lokal. Jangan pernah commit `.env.local`; `.gitignore` mengecualikan `.env*` dan mengizinkan `.env.example`.
3. Jalankan `npm install`, lalu `npm run dev`.

Variabel publik yang diperlukan: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Server memerlukan `SUPABASE_SECRET_KEY` dan `RATE_LIMIT_SALT` (acak dan rahasia). Tanpa konfigurasi lengkap, booking/pelacakan dinonaktifkan dan health check gagal secara generik. Jangan taruh secret dalam kode, screenshot, issue, atau materi lomba.

### Membuat akun staf

Matikan pendaftaran mandiri. Buat akun melalui Supabase Auth Dashboard, lalu beri role dari SQL Editor:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"staff"}'::jsonb
where email = 'EMAIL_STAF';
```

`app_metadata` hanya dapat diubah admin. Akun tanpa role staf ditolak dan sesi lokalnya ditutup.

### Retensi dan `pg_cron`

Form menjelaskan retensi booking selesai/dibatalkan selama 30 hari. Agar pembersihan berjalan, aktifkan extension `pg_cron` dari dashboard Supabase dan jadwalkan kedua fungsi berikut. Jalankan sekali; periksa `cron.job` sebelum menjadwalkan ulang agar tidak membuat duplikat.

```sql
select cron.schedule('hapus-booking-lama', '0 2 * * *', 'select public.purge_old_bookings()');
select cron.schedule('hapus-rate-limit', '0 * * * *', 'select public.prune_rate_limits()');
```

Pastikan timezone jadwal sesuai kebutuhan proyek dan pantau riwayat `cron.job_run_details`.

## Implementasi VibeCoding

Riwayat baseline yang terlihat berisi **15 commit terakhir** bertanggal sampai 27 Desember; metadata commit mencatat author `Claude`. Riwayat itu tidak membuktikan pembagian kerja Rahmad dan Raffa secara personal. Pada audit 28 Desember, validasi input booking/tracking diperketat, request non-staf diarahkan ke Route Handler yang dapat menghapus cookie, health check memeriksa konfigurasi dan kedua jalur koneksi, serta metadata, CSP, ikon, dan alat verifikasi produksi ditambahkan. Rincian serta status pengujiannya ada di [`docs/vibe-coding/prompt-log.md`](docs/vibe-coding/prompt-log.md) dan [`docs/vibe-coding/iterasi-dan-bugfix.md`](docs/vibe-coding/iterasi-dan-bugfix.md).

## Cara juri mencoba fitur dalam 90 detik

1. **0â€“20 detik:** buka beranda, ubah jumlah kilo, lihat tarif, durasi, dan ringkasan nota sebelum antar.
2. **20â€“40 detik:** gunakan booking demo hanya pada deployment yang sudah siap; buka link `/tracking#KODE` dan pastikan hasilnya tidak memuat nama, WA, alamat, atau catatan.
3. **40â€“55 detik:** buka `/smart-care`, pilih bahan dan kondisi, lihat saran berbasis aturan.
4. **55â€“75 detik:** buka `/mitra` untuk melihat gerbang staf. Jangan menaruh kredensial di repo, README, video, atau QR. Jika panitia perlu mencoba panel, tim harus menyiapkan akun demo terpisah dan membagikannya melalui kanal privat yang disetujui panitia; bila belum ada, gunakan rekaman demo yang sudah disensor.
5. **75â€“90 detik:** tunjukkan bukti uji lokal dan diagram RLS. Sebutkan terus terang bahwa produksi belum diuji sampai deployment dan tes nyata selesai.

## Tim

| Nama | Sekolah | Kontribusi individu |
|---|---|---|
| Rahmad Tegar Yurianto | SMK Negeri 2 Klaten | **BELUM DIKONFIRMASI pembagian tugas final** |
| Raffa Agung Nugroho | SMK Negeri 2 Klaten | **BELUM DIKONFIRMASI pembagian tugas final** |

Pastikan daftar ini cocok dengan formulir pendaftaran. Jumlah anggota final juga **BELUM DIKONFIRMASI dari formulir**.

## Verifikasi dan batas yang diketahui

Verifikasi lokal terakhir pada 28 Desember 2026: `npm run lint` lulus, `npm run typecheck` lulus, `npm test` lulus (25 tes di 5 file), dan `npm run build` lulus. GET read-only pada 28 Desember 2026 ke `/`, `/tracking`, `/smart-care`, `/mitra/login`, `/api/health`, `/icon.svg`, `/opengraph-image`, `/robots.txt`, dan `/sitemap.xml` semuanya mengembalikan HTTP 200; health mengembalikan `{"ok":true}`. Beranda live masih memakai Twitter card `summary`, dan HTML live masih menampilkan copy hero versi lama. Hasil GET tidak memvalidasi alur booking, login staf, perubahan status, atau konfigurasi database produksi.

- Supabase asli, deployment Vercel, login staf produksi, ponsel asli: **BELUM DIUJI PRODUKSI**.
- Lighthouse mobile dan tes kegunaan dengan peserta baru: **BELUM DIUKUR / BELUM DIUJI**.
- Validasi aturan bisnis, nomor WhatsApp, relasi pemilik dengan tim, dan data outlet: **BELUM DIKONFIRMASI pemilik**.
- Poster PDF, video, surat pernyataan, serta pengiriman Google Form: **BELUM SELESAI**.

Skrip cek setelah deploy: `./scripts/verify-prod.ps1 -SiteUrl 'https://URL-PRODUKSI' -SupabaseUrl 'https://PROJECT.supabase.co' -PublishableKey $env:NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Jangan simpan key di riwayat perintah yang dibagikan.

## Atribusi dan lisensi

Font Bricolage Grotesque dan Plus Jakarta Sans menggunakan SIL OFL 1.1; ikon dari Lucide menggunakan ISC. Ikon situs adalah SVG orisinal proyek. Daftar aset ada di [`public/ATTRIBUTION.md`](public/ATTRIBUTION.md).
