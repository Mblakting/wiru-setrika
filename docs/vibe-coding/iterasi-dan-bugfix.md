# Iterasi dan bugfix (hanya kejadian nyata)

| Gejala | Penyebab | Perbaikan | Bukti |
|---|---|---|---|
| Booking antar-jemput tanpa zona bisa lolos | CHECK yang bernilai NULL dianggap lolos | `coalesce` sebelum `btrim` | Uji insert ditolak |
| Catatan status lama terbawa ke tahap berikutnya | Trigger tidak mereset `status_note` | Reset saat status berubah | Uji SQL |
| Situs menulis tahap "Dicuci" padahal jasa setrika saja | Spesifikasi awal mengasumsikan laundry | 4 tahap setrika | Render halaman |
| Jepitan terbaca sebagai ikon jeda | Dua batang sejajar | Label dengan benang dan lubang | Render halaman |
| Ikon "Diterima" mirip "Dikemas" | Dua ikon kotak | ClipboardCheck untuk Diterima | Render halaman |
| Smart Care buntu di langkah 3 saat harga kosong | Tombol aktif tetapi form menolak | Lanjut ke hasil dengan "tanyakan lewat WA" | Tinjauan kode, belum diuji di browser |
| Pesan jadwal jemput salah muncul jauh dari field jadwal | Semua error hitung dikirim sebagai `items` | Tiap error membawa nama field, input diberi `min`/`max` | Unit test dan uji browser lokal |
| Label buka berubah dari "Buka 24 jam" saat halaman dimuat | Teks awal berbeda dengan `openLabel` | Teks awal disamakan | Tinjauan kode |
| Rumus ongkir per kg bisa Rp0 untuk pesanan satuan | Dikali `kg = 0` | `Math.max(kg, 1)` | Unit test |
| Akun non-staf meninggalkan sesi di cookie | Redirect tanpa keluar | Login langsung sign out; request halaman/action yang sudah memiliki sesi non-staf diarahkan ke Route Handler `/mitra/keluar` untuk sign out yang dapat menulis cookie | Uji browser lokal sebelumnya; Route Handler baru perlu uji Supabase asli |
| Gagal ubah status menghilangkan filter | Redirect tanpa `status` | Filter dikirim bersama form | Uji browser lokal |
| Endpoint tracking menerima bentuk JSON yang tidak diharapkan dan field ekstra | Kode dibaca melalui `String(body?.code)` tanpa schema | Parse body memakai Zod object strict; kegagalan tetap respons generik tidak ditemukan | Perubahan kode 28 Des; verifikasi akhir perlu dicatat |
| Booking menerima field ekstra secara diam diam | Objek Zod default menghapus properti asing | Object booking dan item kini strict | Perubahan kode 28 Des; unit test akhir perlu dicatat |
| Guard halaman mitra mengarahkan non-staf tanpa menutup sesi | Penutupan sesi hanya ada di action login | Guard staf menutup sesi lokal sebelum redirect | Perubahan kode 28 Des; Supabase asli belum diuji |
| Server Component berisiko gagal menulis cookie saat mengeluarkan non-staf | `requireStaff()` menjalankan `signOut` melalui helper cookie yang sengaja menangkap kegagalan tulis | `requireStaff()` redirect ke `/mitra/keluar`; Route Handler melakukan sign out lokal dan redirect ke login | Lint/typecheck/build lokal; sesi Supabase asli belum diuji |
| Payload form booking tidak punya contract test untuk dua metode | Test sebelumnya hanya menguji builder/schema terpisah dari bentuk payload UI | Tambah test terhadap object dengan field JSON yang sama untuk antar sendiri dan jemput, plus kode lacak spasi/strip | Vitest lokal, hasil run akhir pada laporan |
| Env URL malformed dapat membuat config/build gagal | `new URL()` dipanggil tanpa validasi | Helper `safeSiteUrl` hanya menerima HTTP(S); CSP fallback hanya `'self'` | Lint/typecheck/build lokal |
| Skrip cek produksi tidak memeriksa semua aset publik dan sitemap | Hanya halaman aplikasi inti yang diperiksa | Tambah TLS 1.2, icon/robots/sitemap, cek sitemap tanpa localhost, normalisasi slash | Parser PowerShell; koneksi produksi belum diuji |
| Health check tidak membedakan env server wajib yang kosong | Hanya URL, publishable key, dan endpoint outlet diperiksa | Memeriksa keberadaan konfigurasi server dan koneksi; respons hanya `{ ok }` | Perubahan kode 28 Des; produksi belum diuji |
| Salin kode/link tidak memberi umpan balik aksesibel | Teks tombol berubah tanpa live region | Tambah `aria-live="polite"` untuk pengumuman salinan | Perubahan kode 28 Des; audit pembaca layar belum dilakukan |
| Redesign UI membawa perubahan penuh pada route dan komponen presentasi | Copy seluruh tree berisiko mengganti hardening backend dan data jujur | Audit file per file; adopsi UI terpilih, pertahankan API/schema/SQL dan ubah logout panel ke Route Handler | Lint/typecheck lulus; Vitest 25/25; build lulus; login lokal 360/1440 tanpa overflow; route data-dependent belum dapat diuji sukses tanpa Supabase lokal |
| Review menemukan GET logout pada tautan `Link` dapat melakukan auto-logout dan memberi staf pesan `bukan-staf` | Link menuju Route Handler yang juga dipakai guard non-staf | Tombol staf memakai Server Action `signOut`; Route Handler tetap khusus guard non-staf; seluruh SVG lokal di `next/image` diberi `unoptimized` | Review manusia pre-merge; verifikasi branch dicatat di prompt log |
| Audit kontrak menemukan kekhawatiran pada `pickupAt` payload | UI mengubah `datetime-local` WIB menjadi timestamp ISO tanpa test khusus untuk format offset | Tidak ada mismatch: string menjadi `:00+07:00`, kosong menjadi `null`; payload dan kedua metode ada pada contract test | `booking.test.ts` memvalidasi payload antar sendiri dan antar-jemput; Zod strict menerima offset ISO |
| Tempel kode booking dari `#KODE` atau URL lengkap ditolak di halaman tracking | Form hanya membuang spasi/tanda hubung dan memeriksa panjang | Tambah normalisasi lokal, periksa alfabet kode lama, tetap kirim `{ code }` ke schema strict | Unit test fragment, spasi, tanda hubung, URL, kosong, dan kode invalid |
| Smart Care aman hanya membawa berat dan saran tidak menempel ke booking | Wizard hanya membuat URL `kg` | Tambah kode bahan-kondisi dari allowlist, mapper catatan baku untuk saran non-konfirmasi, serta uji kode salah dan pilihan sensitif | Unit test `care-rules.test.ts`; API dan database tidak berubah |
| Form booking hilang saat kembali ke nota dan error tidak mengarahkan fokus | Nilai dimiliki komponen form yang dilepas ketika kembali | Angkat nilai form ke state memori Kalkulator dan fokuskan field invalid pertama | Typecheck/build lokal; PII tidak masuk local/session storage |
| CTA “Di nota” tidak membantu dan sidebar tidak relevan untuk satu layanan | Item sudah ada tetapi tombol dinonaktifkan; filter kategori selalu mengambil ruang desktop | Tombol aktif menggulir dan memfokus nota; sidebar/filter/count hanya muncul bila katalog memerlukannya | Pemeriksaan lint/typecheck/build; uji visual dengan mock Supabase belum tersedia |
| Keterangan lokasi, jam, dan ongkir berulang; waktu selesai kurang mudah dibaca | Fakta layanan tersebar pada hero, sidebar, dan ringkasan | Hero menyebut layanan/lokasi, sidebar berulang dibuang, waktu selesai diberi label hari ini/besok, dan jam di luar proses dijelaskan setelah mount | Unit test label waktu dan batas jam WIB; browser QA penuh belum dilakukan |
| Pesan mitra hanya menyebut status secara kaku dan jarak memakai titik desimal | Pesan disusun langsung di JSX dan angka tidak melalui locale helper | Tambah pembuat pesan per status/metode dengan link tracking serta formatter `id-ID` | Unit test seluruh status, metode siap diambil/diantar, link, dan `10,1 km` |
| Seed lokal tertinggal dari data usaha yang tim laporkan sudah dikonfirmasi | Seed masih memakai alamat umum dan status `pending` | Sinkronkan alamat, maps URL, FAQ jarak dari Senden, tarif, dan status `verified`; catatan wawancara menandai sumber sebagai informasi tim | Diff seed/docs; database produksi tidak diakses oleh agent |

## 2026-12-29: Audit juri dan sinkronisasi data

Review manusia menangkap bahwa `Link` ke `/mitra/keluar` dapat logout lewat GET/prefetch dan memberi staf pesan `bukan-staf`; tombol kembali memakai Server Action. Audit tambahan menemukan paste kode tracking, tombol “Di nota”, state form, dan alur Smart Care perlu diperbaiki. Perubahan serta hasil tes dirinci dalam [`prompt-log.md`](./prompt-log.md). Pemeriksaan berlaku lokal saja; Supabase produksi dan `pg_cron` tidak dibuka oleh agent.

## 2026-12-29: Audit detail pre-merge 0982244

Maps tidak tampil, nota terpotong di viewport desktop yang ditargetkan, fallback `!booking` membingungkan, dan logo mitra tanpa nama aksesibel. Micro-polish memperbaiki teks estimasi dan tarif dinamis; paste berlabel “Kode booking:” kini dinormalisasi di browser. Hasil lokal: lint/typecheck/build lulus, 33 tes pada 7 file lulus, parser PowerShell dan diff check lulus. Mock Supabase tidak tersedia; bounding-box 1366×768, axe, Preview, dan HP belum diuji. Rincian ada di [`prompt-log.md`](./prompt-log.md).

## 2026-12-29: Merge 4433e30 dan patch grand final

Patch final merapikan akhiran estimasi Smart Care, metadata tanpa-cuci, dan warna tautan Maps. Lint/typecheck/build lulus; Vitest 33/33 pada 7 file. Bukti produksi (9/9 HTTP 200, RLS 401/200, cron succeeded, status verified) berasal dari tim, bukan request yang dijalankan agent. Izin publikasi identitas pemilik belum terkonfirmasi sehingga nama dan hubungan personal tetap tidak dimasukkan ke repo publik.