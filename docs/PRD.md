# PRD: Wiru Setrika, landing page jasa setrika (VibeIT 2026)

## 1. Metadata Dokumen

| Item | Isi |
|---|---|
| Status | Fitur inti selesai dan teruji lokal (27 Des). Data mitra belum divalidasi pemilik |
| Tanggal inisiasi | Sabtu, 26 Desember 2026 |
| Versi | 0.3 |
| Owner / Lead | Rahmad Tegar Yurianto, XII PPLG B, SMKN 2 Klaten |
| Anggota yang disebut tim | Rahmad Tegar Yurianto dan Raffa Agung Nugroho; kecocokan dan jumlah akhir **BELUM DIKONFIRMASI dari formulir** |
| Nama usaha | Wiru Setrika (nama baru, diambil dari wiru: lipatan rapi pada kain jarik) |
| Mitra | Usaha rumahan di Kecamatan Ngawen, Klaten. Identitas pemilik dan hubungannya dengan tim: **BELUM DIKONFIRMASI langsung** |
| Data dari pemilik (26 Des) | Setrika saja Rp4.000/kg, antar-jemput seluruh Klaten, WA +62 815-5369-0671 |
| Menunggu konfirmasi pemilik | Minimal 3 kg, ± 3 jam/kg, radius 10 km, ongkir Rp1.000 per km lebih |
| Tujuan 1 | Menang VibeIT 2026: Vibe Coding Landing Page UMKM (Informatika UII) |
| Tujuan 2 | Portofolio rekayasa yang matang untuk bekal studi D4 TRPL SV UGM / D4 TRO SV UNDIP |

### Cek sebelum coding (hari ini)

1. **Tim harus sudah terdaftar.** Pendaftaran VibeIT berlangsung 9 sampai 20 Desember 2026 dan sudah tutup. Anggota yang bergabung harus sama dengan formulir. Perubahan susunan anggota hanya bisa dengan persetujuan panitia.
2. **Poster A3** berasal dari pembaruan panitia dan tidak tercantum di E-Guidebook. Simpan tangkapan layar pengumumannya.
3. **Aturan teknis objek UMKM dan penilaian** menurut bagian Penutup guidebook masih bisa ditambah. Pantau kanal resmi panitia tiap pagi.
4. **Bidang jasa setrika** adalah pilihan tim (guidebook membebaskan objek selama terkait UMKM).

### Tentang SNBP 2027

Portofolio SNBP diwajibkan untuk prodi seni dan olahraga, jadi repo ini tidak diunggah sebagai berkas portofolio untuk TRPL atau TRO. Nilainya untuk SNBP datang dari prestasi (bila menang, sertifikatnya), dan untuk jangka panjang sebagai bukti kemampuan saat wawancara, magang, atau beasiswa. Konfirmasi aturan prestasi ke guru BK dan laman resmi SNPMB.

### Aturan hitung yang berlaku (27 Des)

| Hal | Aturan |
|---|---|
| Tarif | Rp4.000/kg, minimal 3 kg, dibulatkan ke atas per 0,1 kg |
| Durasi | ± 3 jam per kg, dibulatkan ke atas per jam, hanya berjalan 07.00-19.00 |
| Order | Diterima 24 jam |
| Ongkir | 0-10 km gratis, lebih jauh Rp1.000 per km (dibulatkan ke atas) |
| Jarak | Perkiraan pelanggan, maks 50 km, tanpa API peta |

## 2. Executive Summary dan Alignment Rubrik

Website untuk Wiru Setrika, jasa setrika rumahan di Klaten. Pelanggan melihat tarif, mengisi nota estimasi, lalu mengirim ringkasannya ke WA. Tahap berikutnya menambah booking berkode, pelacakan 4 tahap, dan panel `/mitra`. Ini bukan aplikasi kasir. Jasa yang ditawarkan **setrika saja, tanpa cuci**.

**Status 27 Des:** landing, nota, kirim WA, booking, pelacakan berkode, `/mitra`, dan Smart Care sudah jalan di uji lokal. Belum diuji di Supabase, Vercel, dan HP asli.

| Aspek rubrik | Bobot | Fitur | Bukti yang ditunjukkan ke juri |
|---|---|---|---|
| Fungsionalitas | 25% | Kalkulator, booking, WA, tracking, `/mitra` | Demo end-to-end dua perangkat, unit test kalkulator, checklist QA |
| Kreativitas dan inovasi | 25% | Smart Care Helper, estimasi jam selesai sadar jam buka, nota hidup, label status | Video bagian demo, tabel decision matrix di repo |
| Implementasi VibeCoding | 20% | `docs/vibe-coding/` | Prompt log, before-after bugfix, commit history per anggota |
| Kesesuaian tema dan ide | 15% | Masalah nyata dari catatan pemilik dipetakan ke fitur | `docs/riset/wawancara.md`, foto asli berizin |
| UI/UX Design | 15% | Sistem desain "Nota dan Label" | `DESIGN.md`, uji di 360px sampai 1440px, skor Lighthouse |

**Target terukur** (diukur sebelum submit, angka asli dicatat di README):
- Booking selesai dalam 60 detik atau kurang oleh orang yang belum pernah melihat situs (uji 3 orang).
- Lighthouse mobile: Performance minimal 85, Accessibility minimal 95.
- 0 baris data pelanggan terbaca lewat publishable key.

## 3. Problem Statement dan Validasi Pemilik

### Hipotesis (belum fakta, wajib diuji)

| ID | Hipotesis | Fitur jika benar | Jika salah |
|---|---|---|---|
| H1 | Pelanggan bertanya tarif dan "termasuk cuci tidak?" berulang di WA | Tarif, FAQ | Ringkas FAQ |
| H2 | Pelanggan bertanya "sudah selesai belum?" | Pelacakan, estimasi selesai | Pelacakan turun ke P1 |
| H3 | Pelanggan ragu menyetrika bahan tertentu (batik, jas, sutra) | Smart Care setrika | Cukup FAQ |
| H4 | Alamat dan jadwal jemput bolak-balik di chat | Form antar-jemput | Cukup ringkasan WA |

Problem statement final ditulis setelah jawaban pemilik terkumpul, dengan format: "Pelanggan [usaha] kesulitan [kejadian nyata] sehingga [dampak yang disebut pemilik]."

### Catatan dari pemilik (`docs/riset/wawancara.md`)

Catat jawaban asli, tanggal, dan siapa penjawabnya. Bila usaha milik sendiri atau keluarga, tulis terus terang di file itu dan di README. Jangan membuat testimoni atau wawancara pihak luar.

Catatan jawaban ada di `docs/riset/wawancara.md`. Masih dibutuhkan:
1. Konfirmasi tertulis untuk aturan hitung di bagian 1
2. Pertanyaan pelanggan yang paling sering, dan cara mencatat pesanan sekarang

### Data yang butuh izin tertulis (chat WA cukup)

- [ ] Nama usaha dan logo
- [ ] Alamat dan titik peta
- [ ] Nomor WA yang boleh tampil publik
- [ ] Jam buka dan hari libur
- [ ] Daftar layanan, tarif, berat minimum, durasi
- [ ] Radius gratis dan tarif ongkir
- [ ] Foto tempat kerja, proses, dan hasil (tanpa wajah pelanggan, nota bernama, atau label alamat)
- [ ] Nama atau wajah pemilik di situs, video, dan poster
- [ ] Publikasi di repo GitHub publik dan YouTube
- [ ] Kesediaan mencoba `/mitra` sekali (bahan video dan bukti manfaat)

### Privasi usaha rumahan

Jangan tampilkan alamat rumah lengkap atau nomor pribadi di situs, repo, video, atau poster. Cukup kelurahan atau kecamatan, dan nomor WA yang memang disiapkan untuk publik. **Minggu 27 Des pukul 18.00** semua jawaban di atas sudah terisi.

Selama `verification_status = 'pending'`, situs menampilkan label "Data belum divalidasi pemilik".

## 4. Pengguna dan User Flow

| Persona | Kebutuhan | Hambatan |
|---|---|---|
| Pelanggan harian (mahasiswa, keluarga) | Tahu biaya dan jam selesai dengan cepat | HP kelas menengah, kuota terbatas, enggan daftar akun |
| Pelanggan pakaian khusus (batik/lurik, jas, bahan halus) | Tahu pakaiannya aman disetrika | Takut gosong atau mengilap |
| Pemilik / admin outlet | Pesanan masuk rapi, status mudah diubah | Tangan sibuk, tidak mau sistem rumit |

```
PELANGGAN
Landing ──> Kalkulator ──> Isi data + setuju privasi ──> Booking tersimpan
   │            ▲                                              │
   └─> Smart Care Helper (rekomendasi mengisi kalkulator)      ▼
                                        Kode booking + tombol "Kirim ke WhatsApp"
                                                               │
                                                               ▼
                                        /tracking (masukkan kode) ──> timeline

PEMILIK
WA masuk berisi ringkasan ──> login /mitra ──> "Diterima" saat pakaian tiba
──> geser 1 langkah per tahap ──> "Siap" ──> tombol chat pelanggan
```

## 5. Scope dan Prioritas

**Sudah jadi:** landing, tarif, FAQ, nota estimasi, kirim nota lewat WA, booking berkode, pelacakan berkode, `/mitra` berlogin, Smart Care, metadata Open Graph.

**Belum:** uji di layanan asli dan HP asli, foto asli, validasi pemilik.

**Non-goals:** kasir/POS, pembayaran online, cetak struk, HPP, inventory, akun pelanggan, multi-cabang, notifikasi WA otomatis, pelacakan GPS kurir, CMS untuk edit tarif (edit lewat dashboard Supabase).

## 6. Spesifikasi Fungsional dan Acceptance Criteria

### 6.1 Landing Page
- Given data outlet tersedia, When halaman dibuka di 360px, Then nama usaha, status buka, dan tombol "Isi nota" terlihat tanpa scroll.
- Given layanan `is_active = true`, When bagian layanan tampil, Then layanan dikelompokkan per kategori, urut `sort_order`, dengan satuan yang jelas.
- Given `price` kosong, Then tampil "Tarif belum divalidasi pemilik" dan layanan tidak bisa dipilih di kalkulator.
- Given data belum `verified`, Then banner "Data belum divalidasi pemilik" tampil di atas halaman.
- [ ] Semua tautan navigasi menuju section yang benar, peta (hanya bila `maps_url` ada) membuka tab baru, gambar punya `alt`.

### 6.2 Nota dan Booking
Satu sumber hitung: `lib/pricing.ts` dan `lib/schedule.ts`.
1. `kg`: input 0,5 sampai 50. Ditagih = `Math.ceil(Math.max(berat, min_qty) * 10 - 1e-9) / 10`.
2. `pcs` / `pasang`: bilangan bulat 1 sampai 50.
3. Total = subtotal + ongkir. Bila rumus ongkir belum diisi di database, ditulis "dikonfirmasi lewat WA" dan tidak dihitung.
4. Jam selesai dihitung di jam kerja (`work_start` sampai `work_end`).

- Given nota valid, Then "Lanjut booking" menjadi langkah kedua di panel nota, dan "Kirim nota lewat WA" tetap tersedia.
- Given booking, Then server menghitung ulang dari database, menormalisasi nomor ke `628xx`, memeriksa honeypot dan rate limit, lalu menyimpan snapshot item.
- Given jadwal jemput di luar sekarang sampai 14 hari, Then pesan muncul di bawah field jadwal.
- Given booking tersimpan, Then tampil kode, "Kirim ke WhatsApp", "Salin kode", "Salin link lacak", "Lacak pakaian".

### 6.3 Smart Care Setrika
Tiga langkah: bahan, kondisi, berat. Aturan di `lib/care-rules.ts`, saran berbasis aturan dan bukan machine learning. Bahan halus, sprei, dan pakaian berpayet diarahkan bertanya lewat WA dulu. Semua 20 kombinasi diuji. Tips perawatan wajib disetujui pemilik.

### 6.4 Tracking Publik
- Given kode benar, Then tampil status, waktu tiap tahap, estimasi selesai, ringkasan item, dan metode. Nama, WA, alamat, catatan **tidak pernah** dikirim. Tahap akhir tertulis "Siap diambil" atau "Siap diantar" sesuai metode.
- Given status `dipesan`, Then tampil "Menunggu pakaian kami terima" dan 4 tahap masih kosong. Booking online belum berarti pakaian sudah diterima.
- Given kode salah, Then pesan sama untuk semua kegagalan: "Kode tidak ditemukan. Periksa lagi 8 karakternya."
- Given status `dibatalkan`, Then tampil keterangan batal dan kontak usaha.
- Given status `selesai`, Then 4 tahap tercentang dan tertulis "Sudah diambil".
- [ ] Input menerima huruf kecil, spasi, dan tanda hubung. Tautan `/tracking#KODE` mengisi otomatis (bagian setelah `#` tidak terkirim ke server).

### 6.5 Panel `/mitra`
- Given belum login, When membuka `/mitra`, Then diarahkan ke `/mitra/login`.
- Given login tanpa role `staff`, Then daftar kosong dan update ditolak database.
- Given staf, Then daftar diurutkan terbaru, bisa difilter status, dan punya satu tombol utama "Tandai [tahap berikut]".
- Given salah klik, Then "Kembalikan" mundur satu tahap. Lompat tahap ditolak database.
- [ ] Sesudah `siap` ada tombol "Tandai selesai". Filter bawaan menyembunyikan `selesai` dan `dibatalkan`.
- [ ] Setiap perubahan status atau catatan tercatat di `booking_status_logs`. Nyaman dipakai satu tangan di 360px. Ada tombol chat WA pelanggan.

### 6.6 Konfigurasi Data Asli
- [ ] Nama, tarif, jam, alamat, WA, ongkir, FAQ hanya berasal dari `outlet_settings` dan `services`. Tidak ada yang ditulis mati di komponen (cek dengan `grep`).
- [ ] Dua proyek Supabase: `dev` memakai `seed.dev.sql` (angka fiktif, nama berawalan "CONTOH"), `prod` memakai `seed.prod.sql` (hanya data yang diketahui, sisanya `null`).
- [ ] Sebelum submit semua baris aktif di `prod` berstatus `verified` dan dicocokkan ulang dengan pemilik.
- Given ganti `brand_name` di database, Then seluruh situs berubah setelah revalidasi (60 detik) tanpa ubah kode.

## 7. Arsitektur Teknis dan Data

**Keputusan stack:** TypeScript (bukan JS), Next.js 16 App Router, Tailwind CSS v4, Supabase, Vercel, Zod, lucide-react, Vitest. Buat proyek dengan `create-next-app` dan **pakai versi TypeScript yang dipasangnya**, jangan dinaikkan manual. Commit `package-lock.json`.

```
.
├── CLAUDE.md  README.md  LICENSE  .env.example  .gitignore
├── docs/
│   ├── PRD.md  DESIGN.md
│   ├── riset/wawancara.md
│   └── vibe-coding/{prompt-log.md, iterasi-dan-bugfix.md, pembagian-tim.md, screenshots/}
├── public/{images/, ATTRIBUTION.md}
├── supabase/{migrations/0001_init.sql, seed.dev.sql, seed.prod.sql}
└── src/
    ├── proxy.ts                    # refresh sesi + lindungi /mitra (pengganti middleware.ts)
    ├── app/
    │   ├── layout.tsx  globals.css  page.tsx
    │   ├── tracking/page.tsx
    │   ├── smart-care/page.tsx
    │   ├── mitra/{page.tsx, actions.ts, login/page.tsx}
    │   └── api/{bookings/route.ts, track/route.ts}
    ├── components/{ui/, landing/, calculator/, smart-care/, tracking/, mitra/}
    └── lib/
        ├── pricing.ts  schedule.ts  format.ts  wa.ts
        ├── (nanti) timeline.ts  care-rules.ts  validation.ts
        └── supabase/{public.ts, server.ts, admin.ts}
```

`lib/supabase/admin.ts` memakai secret key dan diawali `import "server-only"`.

`.env.example`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
RATE_LIMIT_SALT=
```
Supabase sedang mengganti key lama `anon` / `service_role` dengan `publishable` / `secret`. Proyek baru memakai nama baru.

### 7.1 Skema (4 tabel inti + `rate_limits`)

Sumber tunggal: `supabase/migrations/0001_init.sql` lalu `0002_wiru_rules.sql`. Keduanya diuji di PostgreSQL 16 dengan peran tiruan, belum di proyek Supabase asli.

Kolom `status_note` dan `zone_*` / `delivery_zones` adalah cadangan dan tidak dipakai UI. `status_note` sengaja tidak diaktifkan: catatan bebas yang tampil di pelacakan publik berisiko memuat data pribadi.

### 7.2 Kontrak API

Publik tidak diberi `INSERT` langsung ke `bookings`, agar total dan status tidak bisa dipalsukan dan rate limit tidak terlewati.

`POST /api/bookings`
```json
{ "name": "Nama Uji", "whatsapp": "08xxxxxxxxxx", "method": "antar_jemput", "distanceKm": 12,
  "address": "Alamat uji", "pickupAt": "2026-12-28T09:00:00+07:00",
  "items": [{ "serviceId": "uuid", "qty": 3 }], "notes": "", "consent": true, "website": "" }
```
Untuk `antar_sendiri`, jarak, alamat, dan jadwal diabaikan. `website` adalah honeypot. Batas 10 percobaan valid per 10 menit per IP.

| Status | Body |
|---|---|
| 201 | `{ "bookingCode", "estimatedTotal", "estimatedDone", "deliveryFee" }` |
| 400 | `{ "error": "validasi", "fields": {} }` |
| 403 / 415 | origin asing / bukan JSON |
| 429 | `{ "error": "terlalu_sering" }` |
| 503 | `{ "error": "gagal_simpan" }` |

`POST /api/track` dengan `{ "code": "XXXXXXXX" }`, batas 60 per 10 menit per IP (Wi-Fi Expo berbagi IP). Mengembalikan `status`, `estimatedDone`, `method`, `items`, `timeline`. Kode salah: 404.

Kunci rate limit = `sha256(RATE_LIMIT_SALT + scope + ip)`. Di produksi, booking dan pelacakan nonaktif bila salt kosong. Waktu tiap tahap diambil saat status terakhir **maju** ke tahap itu (`lib/timeline.ts`), sehingga koreksi salah klik tidak menggandakan tahap.

### 7.3 Matriks RLS

| Tabel | anon | authenticated non-staf | staf | server (secret) |
|---|---|---|---|---|
| `outlet_settings` | SELECT | SELECT | SELECT | penuh |
| `services` | SELECT aktif | SELECT aktif | SELECT aktif | penuh |
| `bookings` | tidak ada | 0 baris | SELECT, UPDATE `status`, `status_note` | penuh |
| `booking_status_logs` | tidak ada | 0 baris | SELECT | penuh |
| `rate_limits` | tidak ada | tidak ada | tidak ada | penuh |

Setup staf: matikan "Allow new users to sign up", buat user di dashboard, lalu jalankan di SQL Editor dan login ulang:
```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"staff"}'::jsonb
where email = 'EMAIL_STAF';
```

### 7.4 Checklist keamanan, privasi, lisensi
- [ ] `.env*` di `.gitignore` (kecuali `.env.example`), GitHub secret scanning aktif
- [ ] Riwayat git tidak memuat pola key service role atau nilai rahasia
- [ ] Bila key pernah ter-commit: **rotate dulu**, baru bersihkan riwayat
- [ ] Data uji, screenshot, dan video hanya memakai nama dan nomor fiktif
- [ ] Teks persetujuan di form menjelaskan data dipakai untuk apa dan kapan dihapus (30 hari setelah selesai atau batal, admin menjalankan `select purge_old_bookings();` di SQL Editor)
- [ ] Password akun demo `/mitra` tidak ditulis di repo, video, atau poster
- [ ] Setiap aset tercatat di `public/ATTRIBUTION.md`
- [ ] Vercel Hobby hanya untuk penggunaan non-komersial. Cukup untuk lomba dan demo, tetapi bila mitra memakainya untuk usaha, pindah ke paket Pro atau hosting yang mengizinkan komersial

## 8. Kolaborasi Tim Paralel

### 8.1 Pembagian tugas

Modul: **A** fondasi (scaffold, DB, RLS, deploy), **B** landing, **C** kalkulator + booking, **D** tracking + `/mitra`, **E** Smart Care, **F** riset, aset, video, poster, dokumen, QA.

| Tim | Lead (Tegar) | Anggota 2 | Anggota 3 | Anggota 4 |
|---|---|---|---|---|
| 2 orang | A, C, D | B, E, F | - | - |
| 3 orang | A, C | B, E | D, F | - |
| 4 orang | A, C, review PR | B | D, E | F, QA |

Semua anggota menulis prompt log modulnya sendiri.

**Fondasi sudah tersedia** di repo, jadi modul bisa langsung dikerjakan paralel.

### 8.2 Git workflow
- `main`: selalu bisa di-deploy. `dev`: integrasi. Fitur: `feat/landing`, `feat/booking`, `feat/tracking-mitra`, `feat/smart-care`, `docs/laporan`
- Commit: `feat(booking): hitung berat minimum`, awalan `feat`, `fix`, `docs`, `style`, `test`, `chore`
- PR ke `dev`, maksimal sekitar 300 baris, di-review 1 orang dalam 1 jam. `dev` ke `main` tiap malam setelah smoke test
- Satu folder komponen satu pemilik. Hanya Lead yang mengubah `types.ts`, `globals.css`, `package.json`, dan migrasi (minta lewat chat)
- Sebelum mulai kerja: `git pull --rebase origin dev`. Jangan force push ke `main` atau `dev`

### 8.3 Definition of Done

| Modul | Selesai bila |
|---|---|
| Fondasi | Migrasi jalan di dev dan prod, uji akses 7.3 lulus, URL Vercel hidup |
| Landing | AC 6.1 lulus, tidak ada data ditulis mati |
| Booking | AC 6.2 lulus, unit test hijau, WA terbuka di HP asli |
| Smart Care | 20 kombinasi teruji |
| Tracking dan mitra | AC 6.4 dan 6.5 lulus, respons diperiksa di tab Network |
| Dokumen | Prompt log terisi, README lengkap |

**QA semua modul:** `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build` lulus. Cek 360, 768, 1280, 1440px. Chrome Android asli, satu iPhone atau Safari bila ada, desktop Chrome dan Firefox. Navigasi keyboard. Keadaan loading, kosong, error. Tidak ada error di console.

## 9. Roadmap (WIB)

| Hari | Target | Jam kunci |
|---|---|---|
| Sab 26 | Tanya pemilik, repo, scaffold, DB dev, deploy kosong, kerangka landing | siang: jawaban pemilik, 13.00 anggota mulai, 21.00 merge |
| Min 27 | Data terisi, landing selesai, `lib/pricing` + test | **18.00 data pemilik lengkap** |
| Sen 28 | Booking + WA, tracking, `/mitra`, data asli masuk prod | 21.00 alur end-to-end pertama |
| Sel 29 | P0 selesai, Smart Care, pemilik cek data dan coba `/mitra` | 20.00 P0 beku |
| Rab 30 | Bugfix, QA, Lighthouse, README, rekam video, draf poster | **21.00 code freeze** |
| Kam 31 | Edit dan unggah video, final QR dan poster, surat pernyataan, submit | 12.00 video online, 15.00 poster final, **18.00-20.00 submit**, batas 23.00 |

Setelah submit: beri tag `v1.0-submission`. Guidebook menyatakan versi saat batas akhir adalah versi final, jadi jangan ubah `main` dan deployment produksi sesudahnya.

**Persiapan Expo (1-7 Jan):**
- [ ] Buka situs dan lacak kode demo **setiap hari**. Supabase paket gratis mem-pause proyek yang sepi selama 7 hari
- [ ] 6 Jan: cek login `/mitra`, siapkan 3 booking fiktif di status berbeda
- [ ] Bawa hotspot sendiri, charger, video demo tersimpan offline, screenshot alur, poster cetak
- [ ] Latihan presentasi 3 menit dan jawaban: apa bagian AI, apa keputusan tim, bagaimana data pelanggan dilindungi
- [ ] Kamis 7 Jan: hadir di Auditorium Prof. DR. K.H. Abdulkahar Muzakir, UII

## 10. Dokumentasi Vibe Coding dan Portofolio

Format `prompt-log.md`, ditulis saat kejadian, bukan dikarang di akhir:

```
### #007 | 28 Des 14.10 | Nama | booking
Alat: AI coding assistant (riwayat commit baseline menampilkan Claude; model/versi tidak tercatat). Perubahan sesi 28 Desember perlu ditinjau manusia dan belum memiliki commit.
Tujuan:
Prompt inti:
Hasil AI:
Yang salah atau kurang:
Keputusan tim dan alasannya:
Verifikasi: (test, screenshot, uji HP)
Commit: abc1234
```

- Entri #001: PRD, DESIGN, CLAUDE disusun dengan bantuan Claude dari brief Lead. Tulis juga apa yang tim ubah.
- `iterasi-dan-bugfix.md`: minimal 5 kasus **nyata** dengan gejala, penyebab, before, after, cara membuktikan.
- `pembagian-tim.md`: kontribusi per orang, dicocokkan dengan commit.
- `screenshots/`: tanpa key dan tanpa data pribadi.
- Surat pernyataan memuat penggunaan AI, isinya harus selaras dengan log ini.

**Isi README:** masalah nyata (catatan dari pemilik), demo URL dan video, screenshot, fitur, diagram arsitektur, model keamanan (matriks RLS), tabel decision matrix, cara menjalankan, hasil uji terukur, penggunaan AI, tim dan kontribusi, lisensi aset.

**Nilai portofolio pribadi:** tulis bagian yang kamu kerjakan sendiri. Unggulkan applied logic (matriks keputusan teruji), keamanan (RLS dan pengujiannya), rekayasa (satu sumber hitung, state machine status), dan data (waktu booking, umpan balik pemilik). Jangan menyebut matriks ini machine learning.

## 11. Risiko dan Mitigasi

| Risiko | Mitigasi |
|---|---|
| Data pemilik belum lengkap | Batas 27 Des 18.00, sisanya tetap `null` dan berlabel belum divalidasi |
| Data berubah atau salah | Pemilik cek ulang 29 Des, kolom verifikasi, foto daftar harga sebagai bukti internal |
| API AI kena limit | AI hanya P2, hasil utama selalu dari rule |
| Internet auditorium tidak stabil | Hotspot, video offline, screenshot |
| Supabase ter-pause sebelum Expo | Akses harian 1-6 Jan, cek dashboard |
| Konflik merge | Pemilik per folder, PR kecil, merge tiap malam |
| Secret bocor | `.gitignore`, secret scanning, rotate segera |
| Spam booking saat situs publik | Honeypot, rate limit, status `dibatalkan` |
| Link atau QR gagal | Uji incognito dan 2 HP berbeda, QR langsung ke URL tanpa pemendek |
| Lingkup melebar | Non-goals di bagian 5, fitur baru ditolak setelah 29 Des 20.00 |

## 12. Checklist Submission

**Poster (PDF A3, 297 x 420 mm, maks 10 MB)**
- [ ] Cocokkan ejaan semua tautan `bit.ly` dengan kanal resmi panitia (huruf `I` dan `l` mirip)
- [ ] Logo UII (bit.ly/LogoUII-VibeIT) dan logo sekolah di kiri atas
- [ ] Foto dan nama tiap anggota
- [ ] Nama tim, nama sekolah, nama anggota di kiri bawah
- [ ] 2 QR di kanan bawah: GitHub dan YouTube, diberi label, minimal 3 x 3 cm

**Video YouTube (3-5 menit, Public atau Unlisted, target 4.15)**

| Waktu | Isi |
|---|---|
| 0.00-0.25 | Nama tim, anggota, SMKN 2 Klaten, logo sekolah, logo UII |
| 0.25-1.00 | Usaha rumahan, hubungan dengan tim, dan masalah nyata (seizin pemilik) |
| 1.00-1.30 | Product overview |
| 1.30-3.20 | Demo penuh: tarif, nota, booking, WA, `/mitra`, pelacakan berubah |
| 3.20-3.50 | Proses vibe coding: satu contoh before-after dan cara verifikasi |
| 3.50-4.15 | Keamanan data, dampak bagi pemilik, penutup |

- [ ] Musik dan aset video berlisensi jelas, tidak ada data pribadi atau password terlihat

**Repo dan berkas**
- [ ] Repo GitHub **publik**, README rapi, URL sama persis dengan QR
- [ ] Surat pernyataan dari bit.ly/TemplatePernyataanVibeIT (keaslian, penggunaan AI, anti-plagiarisme, kesediaan hadir)
- [ ] Unggah lewat bit.ly/PengumpulanKarya_VibeIT, satu formulir per tim
- [ ] Semua link dibuka di incognito tanpa minta izin, semuanya proyek yang sama
- [ ] Simpan bukti submit
