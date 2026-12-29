# Tim Rafa Jaya — Wiru Setrika

**VibeIT 2026 · SMK Negeri 2 Klaten**

**Tahu biaya setrika sebelum antar.** Wiru Setrika membantu warga Desa Senden, Kecamatan Ngawen, Klaten memperkirakan biaya jasa setrika saja—tanpa cuci—sebelum mengirim pakaian.

- Demo: [https://wiru-setrika.vercel.app/](https://wiru-setrika.vercel.app/)
- Repositori: [Mblakting/wiru-setrika](https://github.com/Mblakting/wiru-setrika)
- Video YouTube: [Lengkapi oleh tim: URL YouTube final]
- Screenshot: [Lengkapi oleh tim: 1 — Nota 1366px, antar-jemput 12 km, 3,3 kg]; [2 — Smart Care dan tracking]; [3 — Panel Mitra fixture, tanpa PII]. File PNG belum ada; jangan menautkan image sebelum ditambahkan.

## Tiga hal yang membedakan

1. **Nota sebelum antar:** pelanggan melihat rincian dan estimasi; server menghitung ulang total booking.
2. **Smart Care ke nota:** panduan berbasis aturan lokal, bukan model AI; bahan sensitif diarahkan bertanya ke pemilik.
3. **Tracking `#KODE`:** status dapat dilihat tanpa nama, nomor WhatsApp, alamat, atau catatan pelanggan.

## Bukti produksi, keamanan, dan otomasi — 29 Desember 2026

Ringkasan berikut berasal dari pengecekan yang **dilaporkan tim**. Codex tidak mengulang request ke produksi dalam patch ini.

- 9/9 rute publik mengembalikan HTTP 200; `/api/health` memberi `{"ok":true}`: `/`, `/tracking`, `/smart-care`, `/mitra/login`, `/api/health`, `/icon.svg`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`.
- Header yang dicek tim: CSP, Permissions-Policy, Referrer-Policy `same-origin`, Strict-Transport-Security, X-Content-Type-Options `nosniff`, dan X-Frame-Options `DENY`.
- Tim menguji RLS dengan publishable key: `bookings`, `booking_status_logs`, `rate_limits` memberi 401; `outlet_settings` memberi 200.
- Tim melaporkan job `hapus-booking-lama` (`0 2 * * *` UTC / 09.00 WIB) dan `hapus-rate-limit` (`0 * * * *`) active dan run `succeeded`. Detail command: [Lengkapi oleh tim: salin `cron.job.command` tanpa secret].
- **Lighthouse Mobile produksi:** [Lengkapi oleh tim setelah diukur di Chrome Incognito]. Jangan memakai skor lokal sebagai skor produksi.
- Uji lokal yang tercatat: lint, typecheck, build lulus; **33/33 tes Vitest pada 7 file** lulus. Tim melaporkan axe 0 pelanggaran pada 5 rute lokal dengan Supabase tiruan; audit axe belum diulang pada patch docs ini.

## Proses VibeCoding dan human review

Pada `main` `4433e30`, `git log --format="%an"` mencatat **Claude 15**, **Rahmad Tegar Yurianto 6**, dan **Raffa si Engineer 1**. Angka author tidak mengukur baris kode atau pembagian kerja. Tim menyampaikan Claude dan Codex membantu sebagian besar implementasi dan audit; anggota tim melakukan wawancara, riset sumber, review manusia, keputusan aturan, dan pengecekan produksi.

| Gejala | Akar masalah | Perbaikan | Bukti |
|---|---|---|---|
| Staf dapat logout sendiri dan melihat `bukan-staf` | Tautan `<Link>` ke `/mitra/keluar` dapat ter-prefetch sebagai GET | Server Action `signOut` untuk staf; Route Handler hanya guard sesi non-staf | Temuan review manusia pre-merge |
| Jarak tampil dengan titik dan ongkir perlu jelas di batas | Angka tidak diformat lokal | `id-ID`, gratis sampai 10 km lalu Rp1.000/km lebih | Tes 10 km, 10,1 km, dan 12 km |
| Maps, tinggi nota, dan paste kode perlu perbaikan | Maps belum dirender, hero kurang rapat, prefiks kode tak dikenali | Validasi URL Maps, rapikan hero dan normalisasi `Kode booking:` | Commit `2685ad5` dan tes prefiks; bounding-box belum dicek di Preview |
| Retensi perlu bukti konfigurasi | Janji 30 hari butuh job aktif, bukan hanya teks form | Tim mengecek `cron.job` dan run `succeeded`; command belum dimasukkan | Laporan tim 29 Desember, command tanpa secret masih perlu dilengkapi |

## Tim dan riset usaha

Nama tim **Rafa Jaya**. Raffa Agung Nugroho mewawancarai pemilik pada 18 Desember 2026; Rahmad Tegar Yurianto mencari sumber dan riset kebutuhan. Commit prototipe `2f0e616` tercatat sebagai “Add files via upload” oleh Raffa si Engineer. Nama pemilik dan hubungan personal tidak dimuat di README publik sampai izin publikasi dikonfirmasi. Catatan usaha: [`docs/riset/wawancara.md`](docs/riset/wawancara.md); kontribusi: [`docs/vibe-coding/pembagian-tim.md`](docs/vibe-coding/pembagian-tim.md).

Aturan layanan yang disampaikan tim sebagai hasil konfirmasi: setrika saja, Rp4.000/kg, minimum 3 kg, pembulatan 0,1 kg, sekitar 3 jam/kg, order diterima 24 jam, proses 07.00–19.00 WIB; gratis sampai 10 km dari Desa Senden, selanjutnya Rp1.000/km lebih tanpa dikali berat. Tim melaporkan data outlet dan layanan di Supabase produksi `verified` pada 29 Desember.

## Pekerjaan tim yang belum selesai

- Konfirmasi izin publikasi nama pemilik dan detail hubungan personal.
- Tambahkan tiga screenshot nyata dan cek metadata Website repositori GitHub.
- Catat command cron tanpa secret dan ukur Lighthouse Mobile produksi.
- Unggah video 3–5 menit, finalisasi Poster PDF (maks 10 MB, 2 QR), lengkapi Surat Pernyataan 4 poin dan konfirmasi hadir Expo UII 7 Januari 2027.
- Submit Google Form sebelum 31 Desember 2026 pukul 23.00 WIB.