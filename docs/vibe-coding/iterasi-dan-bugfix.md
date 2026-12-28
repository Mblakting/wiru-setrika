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
