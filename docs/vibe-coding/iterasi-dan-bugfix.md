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
