# Wiru Setrika

Wiru Setrika membantu warga Desa Senden, Kecamatan Ngawen, Klaten melihat perkiraan biaya jasa setrika saja—tanpa cuci—sebelum mengirim pesanan.

## Demo dan repositori

- Demo live: [wiru-setrika.vercel.app](https://wiru-setrika.vercel.app/)
- Repositori: [Mblakting/wiru-setrika](https://github.com/Mblakting/wiru-setrika)
- Video YouTube: **BELUM DIUNGGAH — akan dilengkapi sebelum submit**

## Tampilan

Screenshot belum ditambahkan ke repositori. Isi dengan hasil tangkapan dari versi yang benar-benar diuji dan ditinjau tim.

| Tampilan | Status |
|---|---|
| Beranda dan nota estimasi | [Screenshot belum tersedia — lengkapi oleh tim setelah uji preview] |
| Smart Care dan tracking | [Screenshot belum tersedia — lengkapi oleh tim setelah uji preview] |
| Panel mitra | [Screenshot belum tersedia — lengkapi oleh tim setelah uji preview] |

## Fitur utama

- **Nota transparan:** menunjukkan layanan, jumlah, estimasi waktu, ongkir, dan total; server menghitung ulang nilai booking.
- **Smart Care terhubung ke nota:** saran perawatan memakai aturan lokal, bukan model AI. Untuk saran yang aman, pilihan berat dan catatan baku dapat diteruskan ke nota melalui kode allowlist.
- **Lacak dengan `#KODE`:** halaman publik menampilkan tahap dan ringkasan layanan tanpa nama, nomor WhatsApp, alamat, atau catatan pelanggan. Panel mitra memakai login staf dan RLS.
- **Aturan usaha:** murni setrika, Rp4.000/kg, minimum 3 kg, pembulatan per 0,1 kg, perkiraan sekitar 3 jam/kg. Order diterima 24 jam dan proses setrika berlangsung 07.00–19.00 WIB.
- **Antar-jemput:** gratis sampai 10 km dari Desa Senden; lebih dari 10 km ditambah Rp1.000 per km lebih dan tidak dikali berat.

Aturan usaha di atas dicatat berdasarkan konfirmasi pemilik yang disampaikan tim pada 29 Desember 2026. Catatan dan bagian yang perlu dilengkapi manusia ada di [`docs/riset/wawancara.md`](docs/riset/wawancara.md).

## Proses VibeCoding dan human review

AI membantu implementasi dan audit teknis. Tim tetap meninjau diff, mengonfirmasi aturan usaha, memeriksa hasil, dan menentukan materi yang diserahkan. Beberapa contoh iterasi:

| Gejala | Akar masalah | Perbaikan | Bukti |
|---|---|---|---|
| Tautan Keluar mitra dapat meminta GET yang memicu logout dan menampilkan `bukan-staf` untuk staf | Tombol memakai `Link` ke Route Handler guard | Tombol staf memakai Server Action `signOut`; Route Handler tersisa untuk sesi non-staf | Review manusia pre-merge, lint, typecheck, build lokal |
| Ongkir perlu jelas di batas 10 km dan angka desimal | Jarak lebih dari radius harus dihitung per km lebih dan dibulatkan sesuai aturan pricing | Harga tetap dihitung server; angka jarak ditampilkan dengan format lokal Indonesia | Unit test batas 10 km, 10,1 km, dan jarak 12 km |
| Paste `#KODE` atau URL lengkap gagal di pelacakan | Input lama hanya membersihkan spasi dan tanda hubung | Input dinormalisasi di browser lalu tetap divalidasi dengan schema tracking strict | Unit test fragment, URL penuh, format dengan spasi/tanda hubung, dan input salah |
| Saran bahan tidak tersambung ke nota dan pilihan sensitif memberi aksi campur | Smart Care dan kalkulator sebelumnya hanya berbagi berat | Kode pilihan allowlist membawa berat dan catatan baku; saran sensitif hanya menawarkan tanya pemilik | Unit test mapper allowlist; uji browser penuh masih menunggu mock Supabase |

## Kontribusi dan alat

Riwayat Git saat ini mencatat commit prototipe awal `2f0e616` atas nama “Raffa si Engineer”, commit integrasi/redesign `c536dd4` dan perubahan lain atas nama Rahmad Tegar Yurianto, serta sejumlah commit atas nama Claude. Metadata commit menunjukkan siapa yang tercatat sebagai author; metadata itu tidak membuktikan pembagian kerja non-Git atau kepemilikan setiap baris kode. Codex membantu audit dan perubahan pada branch ini; keputusan dan review akhir tetap milik tim. Pembagian kerja non-Git: [Lengkapi oleh tim berdasarkan peran yang benar-benar disepakati]. Rincian dan bukti commit ada di [`docs/vibe-coding/pembagian-tim.md`](docs/vibe-coding/pembagian-tim.md).

## Arsitektur dan privasi

```mermaid
flowchart LR
  C[Pelanggan] --> W[Next.js]
  W -->|data layanan, publishable key| DB[(Supabase dengan RLS)]
  W -->|booking dan pelacakan| DB
  S[Staf] -->|login staf| W
  W -->|sesi staf| DB
  C -. nota yang dibagikan .-> WA[WhatsApp]
```

API booking memvalidasi payload strict dan menghitung ulang total di server. Pelacakan publik hanya menerima kode booking; kode dari tautan dibaca setelah `#` di browser. Kunci rahasia Supabase hanya untuk server. Jangan memasukkan key, data pelanggan, atau kredensial demo ke repo, screenshot, video, atau QR.

## Menjalankan lokal

1. Jalankan migrasi `supabase/migrations/0001_init.sql` lalu `0002_wiru_rules.sql`.
2. Siapkan variabel lokal mengikuti `.env.example` tanpa membagikan nilainya.
3. Jalankan `npm install`, lalu `npm run dev`.

`supabase/seed.prod.sql` berisi nilai yang disampaikan tim sebagai data usaha terkonfirmasi. Seed tersebut tidak membuktikan status database produksi. Retensi 30 hari di form memerlukan jadwal `pg_cron`; tim masih harus memeriksa `cron.job` dan riwayat job pada Supabase sebelum menyatakan pembersihan aktif.

## Status uji dan pekerjaan tersisa

- Branch `feat/merge-redesign`: lint dan typecheck lulus; Vitest lulus **32 tes pada 7 file**; build Next.js lokal lulus. Ini hasil lokal, bukan hasil Supabase produksi atau Vercel Preview.
- Browser lokal sebelumnya tidak memiliki Supabase lokal terkonfigurasi; route yang memerlukan data usaha menampilkan keadaan gagal memuat. Mock Supabase, preview Vercel, tes HP asli, dan Lighthouse belum diklaim lulus.
- Menurut informasi tim, data `outlet_settings` dan `services` di Supabase produksi telah ditandai `verified` pada 29 Desember 2026. Agent tidak memeriksa database produksi langsung.
- Setelah deploy, tim perlu mengulang `verify-prod.ps1`, memeriksa `pg_cron`, booking dan nota WhatsApp, tracking `#KODE`, login staf/non-staf, serta Lighthouse pada perangkat nyata.
- Konfirmasi detail pemilik, screenshot, video YouTube, poster, surat pernyataan, dan pengiriman Google Form tetap menjadi pekerjaan tim.
