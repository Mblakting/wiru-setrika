## 2026-12-26: UI inti "Nota dan Jemuran"
- **Prompt:** bangun UI sesuai CLAUDE.md, DESIGN.md, PRD.md.
- **Hasil:** beranda (hero, nota estimasi, daftar tarif), komponen TaliJemuran, pricing.ts, schedule.ts, format.ts.
- **Koreksi:** dua komponen gagal tersimpan (folder tidak terbentuk) lalu ditulis ulang; tautan muat ulang diperbaiki agar lolos lint.
- **Verifikasi (kerangka create-next-app sementara):** lint, tsc, dan 2 tes lolos. Build lolos hanya setelah font Google dilepas (tidak bisa diunduh di sandbox) dan cacheComponents dimatikan. Cek visual belum dilakukan.
- **Commit:** belum.

## 2026-12-26: Audit desain
- **Prompt:** audit kritis anti-AI-slop terhadap DESIGN.md.
- **Koreksi:** jemuran diganti tali, jepitan, dan label; nota diberi kepala, harga satuan, baris ongkir; tombol tarif jadi teks; judul 2 baris.
- **Verifikasi:** render 360/768/1280/1440 dengan data contoh fiktif; hasil perintah lihat laporan. Commit: belum.

## 2026-12-26: Perbaikan terarah
- **Prompt:** perbaiki daftar tarif, label durasi, waktu `now`, minimal pending, nota kosong, pembulatan stepper, jemuran, dan env Supabase.
- **Before -> after:** kolom kosong -> teks tarif memakai sisa ruang; "jam kerja" -> "jam" bila jam tutup dihitung; waktu diperbarui tiap 60 detik; minimal pending tidak diterapkan dan diberi catatan; ada tautan daftar tarif saat nota kosong; tahap selesai bg-sunken; animasi hanya tahap aktif; tanpa fetch bila env kosong.
- **Koreksi:** catatan minimal sempat tidak muncul (membaca objek yang sudah diubah); pesan "Diisi" sempat membulatkan 4,25 menjadi 4,3.
- **Verifikasi:** lint, tsc, 3 tes lolos; build lolos dengan font lokal dan cacheComponents mati, gagal dengan next/font/google (jaringan sandbox); render 360/768/1280/1440 dengan data fiktif.
- **Commit:** belum.

## 2026-12-26: Fondasi proyek dan penyesuaian ke jasa setrika
- **Alat:** Claude.
- **Prompt:** lengkapi file proyek yang hilang, terapkan polesan hasil audit; jasa hanya setrika, nama usaha dicarikan.
- **Before -> after:** repo hanya `src` dan `docs` -> proyek utuh; 5 tahap cuci -> 4 tahap setrika; WA tanpa isi -> ringkasan nota; "26 jam kerja" -> "± 2 hari"; jepitan mirip ikon jeda -> label menggantung.
- **Verifikasi:** lint, tsc, 6 tes, build lolos; migrasi dan seed dijalankan di PostgreSQL 16 dengan peran tiruan; render 360/768/1280 dengan data dari seed lewat server tiruan. Belum: Supabase asli, Vercel, HP asli.
- **Commit:** belum.

## 2026-12-27: Tahap 2 (aturan baru, booking, pelacakan, /mitra, Smart Care)
- **Alat:** Claude.
- **Prompt inti:** terapkan aturan setrika (min 3 kg, 3 jam/kg, ongkir 10 km), booking server-only, pelacakan tanpa data pribadi, panel staf, wizard "Cek Sebelum Setrika", commit per modul.
- **Jawaban Lead:** gratis ongkir (ditafsirkan sampai 10 km); order 24 jam, dikerjakan 07.00-19.00. Rumus di atas 10 km belum dipilih.
- **Yang salah lalu diperbaiki:** satu harapan tes jadwal salah hitung (kode benar); wizard berhenti di langkah 3 bila layanan tidak tersedia; teks persetujuan data diperjelas.
- **Verifikasi:** lint, tsc, 19 tes, build. Migrasi dan seed di PostgreSQL 16 dengan peran tiruan (publik ditolak membaca booking). Alur di browser 360 dan 1280 dengan server tiruan REST/Auth di atas database yang sama: booking, lacak tanpa data pribadi, non-staf ditolak, maju, kembalikan, batal, keluar, rate limit. **Belum:** Supabase asli, PostgREST, Auth asli, Vercel, HP asli.
- **Commit:** lihat `git log`.

Hash commit Tahap 2: `c0fc9a5`, `913b2f3`, `a5a67df`, `181f3c3`, `dbf6a88`, `e12eb28`, `d759c7e`.

## 2026-12-27: Perbaikan dari tinjauan
- **Alat:** tinjauan kode dari asisten AI lain yang ditempel Lead, dikerjakan dengan Claude.
- **Prompt inti:** ongkir Rp1.000 per km lebih; perbaiki error jadwal, label awal, ongkir Rp0, sesi non-staf, filter mitra; tambah salin link, metode di pelacakan, Open Graph, header; sinkronkan dokumen.
- **Keputusan:** `status_note` tidak diaktifkan. Header `apikey` saja dipertahankan sesuai dokumen Supabase, tanpa perubahan kode.
- **Verifikasi:** lint, tsc, 22 tes, build. Alur diulang di browser 360 px dengan server tiruan di atas PostgreSQL 16: ongkir 12 km Rp2.000, error jadwal di field jadwal, salin link, "Siap diantar", non-staf tanpa sisa sesi, filter bertahan, tanpa error konsol. **Belum:** layanan asli dan HP asli.
- **Commit:** `f613e7d`, `93f939c`, `2484995`, `3d8ef0b`.
