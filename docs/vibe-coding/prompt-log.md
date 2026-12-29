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

## 2026-12-28: Audit dan kesiapan verifikasi
- **Brief:** audit keamanan, aksesibilitas, dokumentasi proses VibeCoding, dan persiapan cek produksi. Aturan utama: jangan membuka secret, jangan mengklaim tes produksi, dan jangan mengarang wawancara atau kontribusi personal.
- **Temuan dari inspeksi kode:** body tracking dikonversi dengan `String(...)` dan menerima properti tambahan; input booking juga belum menolak properti ekstra. Pemeriksaan role staf terjadi saat login, tetapi guard halaman hanya mengarahkan user non-staf. Health check mengecek tabel publik tetapi tidak memastikan seluruh env booking tersedia. Umpan balik salin kode/link tidak memiliki live region. README dan daftar tim memiliki placeholder.
- **Perubahan sesi ini:** skema Zod ketat untuk booking/tracking, sesi lokal ditutup juga pada guard staf, health check memeriksa konfigurasi tanpa menampilkan env, CSP dan header lain, ikon SVG orisinal, metadata Twitter/OG, robots/sitemap berbasis URL deployment, skrip verifikasi produksi, serta dokumentasi kompetisi.
- **Verifikasi aktual sesi audit pertama:** `npm run lint` lulus; `npm run typecheck` lulus; `npm test` lulus, 23 tes pada 5 file; `npm run build` lulus. Parser PowerShell 5.1 menerima `scripts/verify-prod.ps1`. Pemeriksaan ini lokal. Supabase asli, Vercel, browser/ponsel asli, Lighthouse, konfirmasi pemilik, dan pengumpulan lomba tetap **BELUM DIUJI / BELUM DIKONFIRMASI**.
- **Review manusia:** belum dilakukan. Perubahan sesi ini belum di-commit; tidak mengatribusikan pekerjaan kepada anggota tim.

## 2026-12-28: Audit penutup lanjutan
- **Temuan:** logout non-staf pada `requireStaff()` terjadi dari Server Component, tempat penulisan cookie dapat gagal. Payload UI perlu diuji pada bentuk `antar_sendiri` maupun `antar_jemput`; URL env yang malformed berpotensi membuat build gagal.
- **Perbaikan:** guard sekarang mengarahkan user non-staf ke Route Handler `/mitra/keluar` untuk `signOut({ scope: "local" })`; login tetap langsung menutup sesi non-staf. Helper URL memvalidasi HTTP(S), CSP hanya menambahkan origin Supabase valid, dan URL Supabase dinormalisasi tanpa slash akhir.
- **Kontrak dan aksesibilitas:** tambah contract test booking kedua metode dan tracking berkode spasi/strip; status pencarian dan hasil Smart Care diumumkan live region. Tambah OG image 1200×630 dengan bentuk/CSS lokal tanpa mengambil font eksternal.
- **Verifikasi aktual audit lanjutan:** `npm run lint`, `npm run typecheck`, `npm test` (25 tes, 5 file), dan `npm run build` lulus; parser PowerShell lulus. Next.js memberi peringatan lokal metadataBase tidak tersedia dan memakai localhost untuk resolusi URL social image; deployment perlu `NEXT_PUBLIC_SITE_URL` atau `VERCEL_PROJECT_PRODUCTION_URL`. Tes produksi tetap **BELUM DIUJI PRODUKSI**.

## 2026-12-28: Audit silang dan integrasi tampilan redesign
- **Brief:** bandingkan `wiru-setrika-redesign/wiru-setrika-main` dengan `LaundryApp`, ambil peningkatan UI yang sesuai, dan jaga branch `main`, keamanan, aturan bisnis, serta kejujuran status uji.
- **Perubahan yang diadopsi:** token visual nila, header responsif, nota/kalkulator, ringkasan booking, daftar layanan, diagram tahap, tracking, Smart Care, dan tampilan panel/login mitra. Tema warna metadata dan ikon diselaraskan. Setelah review manusia, tombol Keluar staf memakai Server Action `signOut`; Route Handler `/mitra/keluar` hanya untuk sesi non-staf yang diarahkan dari `requireStaff()`. Semua `<Image src="/icon.svg">` diberi `unoptimized`. Kontrak payload BookingForm cocok dengan schema strict, termasuk `pickupAt` ISO dengan offset WIB atau `null`; Tracker hanya mengirim `{ code }`.
- **Ditolak/dipertahankan:** tidak menyalin dependency atau lockfile, logika API/server, validasi, helper bisnis, SQL/migrasi, seed, `verify-prod.ps1`, atau wawancara. Tidak menyalin `next-env.d.ts`, `tsconfig.tsbuildinfo`, maupun `.env*`. Branch utama tetap tidak disentuh.
- **Verifikasi aktual lokal:** lint dan typecheck selesai tanpa error; Vitest 5 file / 25 tes lulus; build Next.js selesai. Login lokal diperiksa di lebar 360 dan 1440 px: tidak overflow, satu H1, label input hadir, dan tidak ada error konsol/hydration yang tertangkap. Beranda, tracking, dan Smart Care belum dapat diperiksa dalam keadaan sukses karena Supabase lokal tidak dikonfigurasi; tidak ada uji produksi atau HP asli.
- **Status:** belum direview manusia, belum dimerge, dan belum dideploy.

## 2026-12-28: Review manusia pre-merge
- **Temuan review:** `<Link href="/mitra/keluar">` pada tombol Keluar dapat memicu logout lewat prefetch GET. Route Handler tersebut mengarahkan ke `?error=bukan-staf`, sehingga pesan itu keliru bagi staf yang sengaja keluar.
- **Perbaikan:** tombol Keluar staf dikembalikan ke form Server Action `signOut`; Route Handler `/mitra/keluar` tetap khusus untuk sesi non-staf yang keluar melalui `requireStaff()`.
- **Pengecekan tambahan:** seluruh pemakaian `<Image>` untuk `/icon.svg` sekarang `unoptimized`, bukan mengaktifkan `dangerouslyAllowSVG`. Payload `BookingForm` cocok dengan `bookingSchema.strict()` dan `items[].strict()`; `pickupAt` menjadi ISO `+07:00` ketika dijadwalkan atau `null`. Payload `Tracker` hanya `{ code }`, cocok dengan `trackSchema.strict()`.
- **Verifikasi aktual branch:** `rg` menemukan `/mitra/keluar` hanya di `requireStaff()`; semua `<Image>` untuk `/icon.svg` memakai `unoptimized`; payload booking/tracking cocok dengan schema strict dan contract test (25/25). Lint, typecheck, build, `git diff --check`, dan secret scan lulus/0 temuan. Belum ada uji produksi atau Vercel Preview.
## 2026-12-29: Audit juri pre-freeze dan winning polish
- **Review manusia:** menjaga tombol Keluar staf pada Server Action setelah temuan prefetch; `/mitra/keluar` hanya dipakai `requireStaff()` untuk sesi non-staf. Semua ikon SVG lokal pada `next/image` menggunakan `unoptimized`.
- **Perbaikan UX:** hero menyebut setrika tanpa cuci dan alamat, lebih ringkas untuk HP, tombol lacak/cek bahan sekunder tersembunyi di hero mobile, status jam tidak diulang di hero. Satu layanan tidak menampilkan filter/sidebar/jumlah layanan yang tidak berguna. Tombol item yang sudah masuk nota sekarang memfokuskan kartu nota.
- **Booking dan Smart Care:** nilai form disimpan di state memori, error memfokuskan input invalid pertama. Tracking menerima kode, fragment, dan URL penuh lewat normalisasi browser sambil mempertahankan `trackSchema.strict()`. Smart Care memakai allowlist kode bahan-kondisi untuk berat dan catatan baku; rekomendasi sensitif hanya menawarkan tanya pemilik dan fokus berpindah antar langkah.
- **Transparansi dan WhatsApp:** nota menjelaskan hitung ulang server, timbang ulang, ongkir, dan privasi tracking; waktu selesai memakai label hari ini/besok dan catatan jam setrika setelah mount. Pesan WA mitra mengikuti status/metode dan menyertakan tautan tracking; jarak menggunakan koma desimal Indonesia.
- **Data dan dokumentasi:** seed lokal serta catatan wawancara diselaraskan dengan fakta yang disampaikan tim sebagai konfirmasi pemilik. Agent tidak mengakses Supabase produksi. README, attribution, dokumentasi desain, pembagian tim berbasis bukti commit, storyboard, dan checklist lomba disinkronkan; screenshot belum tersedia.
- **Verifikasi lokal:** lint, typecheck, build lulus; Vitest **32 tes pada 7 file** lulus. Encoding scan menemukan 0 mojibake/C1/replacement chars, scan `IRIS` 0 hasil, `git diff --check` lulus, secret scan 0 hasil. Tidak ada dependency atau migrasi SQL baru.
- **Batas verifikasi:** tidak tersedia mock Supabase lokal. Browser QA pada 360×740/1366×768, Vercel Preview, HP asli, Lighthouse, login staf produksi, dan `pg_cron` belum diuji.

## 2026-12-29: Audit detail 0982244
- **Temuan:** tautan Maps tidak tampil walau ada di outlet data; total nota kurang muat di target desktop; fallback booking online aktif/nonaktif kurang tepat; tautan logo mitra tidak bernama secara aksesibel. Review juga menemukan pengulangan kata pada estimasi, tarif hardcode di blok cara hitung, dan prefiks “Kode booking:” belum dikenali saat paste.
- **Perbaikan:** tambahkan `maps_url` ke tipe dan query serta render link HTTP(S) aman; rapatkan hero; perbaiki fallback dan nama tautan; gunakan data outlet pada blok transparansi; rapikan badge/estimasi Smart Care; normalisasi prefiks kode tetap di sisi browser.
- **Verifikasi aktual lokal:** lint, typecheck, build lulus; Vitest 33 tes pada 7 file lulus; parser `verify-prod.ps1` dan `git diff --check` lulus. Scan seluruh 62 file teks: BOM 0, mojibake/C1 0, smart quotes kode/SQL 0; secret scan 0. Tidak ada mock Supabase lokal, jadi bounding-box, tautan ter-render, axe, Preview, Lighthouse, HP asli, dan produksi belum diuji.

## 2026-12-29: Merge 4433e30, verifikasi produksi/pg_cron, audit grand final, data tim Rafa Jaya, dan patch Wizard.tsx
- **Branch/base:** `fix/final-freeze` dari `main` `4433e30`.
- **Patch kode:** Smart Care membuang prefiks “Kira-kira” setelah label “selesai”; metadata menyebut jasa setrika saja tanpa cuci; tautan Maps menggunakan `text-nila` dengan validasi URL yang sudah ada. Tidak ada perubahan dependency, migrasi, API, atau nilai seed.
- **Fakta tim:** nama tim Rafa Jaya, sekolah SMK Negeri 2 Klaten; Raffa Agung Nugroho wawancara pada 18 Desember 2026; Rahmad Tegar Yurianto melakukan riset sumber. Author count `main` 4433e30: Claude 15, Rahmad 6, Raffa si Engineer 1. Izin publikasi nama pemilik dan hubungan personal belum dikonfirmasi; karena repo publik, identitas itu tidak ditambahkan.
- **Laporan produksi dari tim:** 9/9 rute HTTP 200, health `ok`, header keamanan, uji RLS 401/200, dua cron active dan `succeeded`, serta data verified. Codex tidak mengulang request produksi; command cron tidak dimasukkan.
- **Gerbang lokal aktual:** lint/typecheck/build lulus; Vitest 33 tes pada 7 file; scan encoding 62 file BOM 0/mojibake-C1 0/smart quotes kode-SQL 0; secret scan 0; parser PowerShell dan diff check lulus.
- **QA visual:** tidak ada mock Supabase yang tersedia untuk agent. Bounding-box 1366×768, axe, Vercel Preview, Lighthouse produksi, dan HP asli tidak diklaim lulus. Tim sebelumnya melaporkan axe 0 pada 5 rute lokal dengan mock.