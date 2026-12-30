# Wiru Setrika

Landing page dan sistem operasional digital untuk jasa setrika di Desa Senden, Kecamatan Ngawen, Klaten. Pelanggan dapat melihat tarif dan estimasi, membuat booking berkode, lalu memantau tahap pesanan. Panduan Smart Care memakai aturan perawatan yang dicatat di aplikasi, bukan diagnosis AI.

- Demo: [wiru-setrika.vercel.app](https://wiru-setrika.vercel.app/)
- Repository: [Mblakting/wiru-setrika](https://github.com/Mblakting/wiru-setrika)

## Masalah dan solusi

Aturan tarif, penjemputan, dan waktu pengerjaan perlu terlihat jelas sebelum pelanggan mengirim pakaian. Wiru Setrika mengubah aturan layanan menjadi nota estimasi, form booking, tautan WhatsApp yang disiapkan pengguna, dan halaman tracking berkode. Panel mitra membantu staf memperbarui status pesanan. Data kontak booking tidak ditampilkan pada hasil tracking publik.

## Fitur utama

- Nota estimasi berdasarkan layanan, berat/jumlah, metode antar, ongkir, dan waktu pengerjaan; nilai booking dihitung ulang di server.
- Booking tersimpan dengan kode pelacakan. Ringkasan dapat dibuka melalui WhatsApp setelah pengguna memilih tautannya.
- Tracking berkode menampilkan tahap dan estimasi dengan pemilihan kolom publik yang terbatas.
- Smart Care memetakan pilihan bahan dan kondisi ke saran berbasis aturan serta dapat meneruskan pilihan aman ke nota.
- Panel mitra untuk melihat dan mengubah status; badge jadwal jemput hanya aktif selama status `dipesan`.
- Layout responsif untuk layar ponsel dan desktop.

## Arsitektur

```text
Browser (Next.js App Router)
  ├─ baca data outlet ──────────────────────────────> Supabase
  ├─ booking ─> API server ─> validasi Zod + hitung ulang ─> Supabase
  ├─ tracking ─> API server ─> hasil publik terbatas ──────> Supabase
  └─ tautan WhatsApp ─> pengguna meninjau lalu mengirim pesan

Panel mitra ─> autentikasi dan aksi server ─> Supabase
```

Migration mengaktifkan RLS dan mengatur akses tabel.

### Verifikasi produksi — 30 Desember 2026

Diperiksa 30 Des 2026 (read-only bersama Claude + cek dashboard tim): RLS aktif di 5 tabel (`anon` hanya baca `outlet_settings` & layanan aktif, akses pesanan hanya staf), semua fungsi mengunci `search_path`, signup publik/anonim dimatikan (hanya 2 akun uji tim: 1 staf, 1 non-staf), `pg_cron` 1.6.4 aktif dengan run terakhir `succeeded` (`hapus-booking-lama` harian 02.00 UTC & `hapus-rate-limit` per jam), dan pesanan `Selesai` di `/mitra` live terverifikasi tanpa badge urgensi.

## Menjalankan lokal

Gunakan Node.js 20.9 atau lebih baru. Dari root repository:

1. Jalankan migration secara berurutan: `supabase/migrations/0001_init.sql`, lalu `supabase/migrations/0002_wiru_rules.sql`.
2. Siapkan variabel lokal mengikuti nama pada `.env.example`; jangan commit nilai rahasia.
3. Jalankan:

```bash
npm install
npm run dev
```

Perintah verifikasi proyek:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Implementasi VibeCoding dan human-in-the-loop

Riwayat keputusan dan perubahan dicatat di [prompt-log.md](docs/vibe-coding/prompt-log.md) dan [iterasi-dan-bugfix.md](docs/vibe-coding/iterasi-dan-bugfix.md). Keduanya memuat brief, koreksi, implementasi, dan batas verifikasi. Git history serta catatan proyek menyebut Claude dan Codex sebagai alat bantu implementasi dan audit; metadata commit menunjukkan author tercatat, bukan ukuran kontribusi baris kode.

Tim menentukan aturan layanan dan materi, meninjau diff, memeriksa tes, serta memutuskan perubahan yang diterima. Contoh review manusia pre-merge: tombol keluar staf memakai Server Action `signOut` agar navigasi/prefetch GET tidak mengakhiri sesi staf; route `/mitra/keluar` dipertahankan untuk sesi non-staf. Payload booking dan tracking divalidasi ketat dengan Zod di server. Migration dan atribusi aset juga ditinjau di repository.

| Kasus | Temuan dan sebab | Perbaikan | Bukti di repository |
|---|---|---|---|
| 1. Keluar staf | `<Link>` menuju `/mitra/keluar` dapat meminta GET saat prefetch dan memberi staf pesan `bukan-staf`. | Form tombol staf memanggil Server Action `signOut`; guard tetap memakai route untuk sesi non-staf. | Review pre-merge; commit `c536dd4`; catatan di `docs/vibe-coding/`. |
| 2. Ongkir dan format jarak | Batas radius dan jarak desimal perlu dijelaskan secara konsisten. | Perhitungan biaya tetap di server; tampilan menggunakan format angka lokal dan menyebut km lebih. | Tes jarak 10 km, 10,1 km, dan 12 km; riwayat commit `c0fc9a5`, `f613e7d`, `2685ad5`. |
| 3. Maps, nota, dan paste kode | Tautan Maps belum tampil, nota perlu menyesuaikan viewport, dan input tracking perlu menerima prefiks/URL. | Validasi URL Maps, rapikan nota, normalisasi kode di browser lalu validasi ketat di API. | Commit `2685ad5`; tes validasi kode. |
| 4. Retensi | Teks retensi memerlukan mekanisme penghapusan yang sesuai. | Migration menyediakan fungsi pembersihan booking; jadwal produksi diperiksa melalui dashboard tim. | `supabase/migrations/0001_init.sql`; ringkasan audit produksi di atas. |
| 5. Badge jadwal jemput | Audit AI (Claude) pra-submit menemukan badge `Terlewat` masih ikut tampil setelah status melewati tahap menunggu jemput. | Tim meninjau temuan, menguji transisi, lalu membatasi `pickupUrgency` ke status `dipesan`; status `diterima`, `disetrika`, `dikemas`, dan `siap` menyembunyikan badge. | Commit `247e38a`; transisi status diperiksa lokal; gate lokal lulus dengan 37/37 tes. |

### Transparansi penggunaan AI

Claude dan Codex disebut dalam catatan proyek sebagai alat bantu untuk implementasi dan audit. Log mencatat perubahan kode serta koreksi yang ditinjau; tidak digunakan untuk mengarang wawancara atau hasil produksi. Anggota tim bertanggung jawab atas aturan usaha, riset, review manusia, dan keputusan akhir. Audit produksi pada bagian di atas merupakan pemeriksaan read-only bersama Claude dan cek dashboard tim.

## Tim dan materi lomba

**Rafa Jaya — SMK Negeri 2 Klaten**

Ketua: Rahmad Tegar Yurianto · Anggota: Raffa Agung Nugroho

- Poster PDF: [ISI URL POSTER PDF]
- Video demo YouTube: [ISI URL VIDEO YOUTUBE]
- Naskah demo: [naskah-video.md](docs/lomba/naskah-video.md)

Nama pemilik usaha dan kontak pribadi tidak dicantumkan di dokumen ini.

## Atribusi dan lisensi

Ikon proyek dibuat untuk Wiru Setrika. Font lokal Bricolage Grotesque dan Plus Jakarta Sans memakai SIL Open Font License 1.1; Lucide memakai ISC. Paket langsung lain dan catatan lisensi tercantum di [public/ATTRIBUTION.md](public/ATTRIBUTION.md). Daftar tersebut bukan inventaris seluruh dependensi transitif; rujuk lisensi upstream saat memperbarui paket.
