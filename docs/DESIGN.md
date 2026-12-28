# DESIGN: Nota, label, dan lurik

## Arah visual

Wiru Setrika membantu warga melihat perkiraan biaya setrika dan meneruskan pesanan tanpa tanya berulang. Karakter visualnya rapi, terus terang, dan hangat; bentuk nota dan label pakaian menjadi penanda khas. Tidak memakai foto stok, klaim pelanggan, gradien dekoratif, glow, atau emoji sebagai ikon.

## Token dan tipografi

Implementasi memakai Tailwind CSS v4 di `src/app/globals.css`. Latar `bg` adalah `#FAFAFC`, permukaan `#FFFFFF`, bidang lembut `#F4F6F8`, tinta utama `#16222B`, tinta sekunder `#44535E`, dan aksen nila `#1F4E86`. Radius kontrol 10px, kartu 16px, dan stage 20px. Outline fokus memakai nila. Ada dua font lokal: Bricolage Grotesque untuk judul dan Plus Jakarta Sans untuk isi; keduanya sudah menjadi dependency proyek.

Garis lurik `lurik-top` dipakai sebagai aksen pada nota dan beberapa kartu hasil. `rail-bar` membentuk rel visual pada diagram tahap pakaian. Animasi baru mengikuti `prefers-reduced-motion`; CSS dasar membatasi overflow horizontal, tetapi hasil responsif tetap perlu diuji pada browser.

## Susunan halaman

- Header sticky memuat identitas, status penerimaan order, navigasi, dan aksi menuju nota. Navigasi kecil memakai menu mobile.
- Beranda menempatkan ringkasan layanan dan kalkulator nota berdampingan pada layar lebar, lalu daftar tarif dan tahap pengerjaan. Bagian panduan bahan mengarah ke Smart Care.
- Nota merangkum layanan, berat atau jumlah, metode antar, jarak, ongkir, perkiraan waktu, dan total sebelum booking.
- Tracking menerima kode booking dan menunjukkan tahapan tanpa memaparkan nama, nomor WhatsApp, alamat, atau catatan pribadi.
- Smart Care bertanya tentang kain, kondisi, dan perkiraan berat. Sarannya berasal dari aturan perawatan lokal, bukan model AI.
- Panel `/mitra` memakai autentikasi staf dan RLS yang sudah ada. Tombol Keluar staf memakai Server Action `signOut`; Route Handler `/mitra/keluar` hanya menangani pengeluaran sesi non-staf dari `requireStaff()`. Semua pemakaian `next/image` untuk `/icon.svg` memakai `unoptimized` agar SVG lokal tidak masuk optimizer gambar.

## Komponen dan aksesibilitas

Tombol dan kontrol berukuran setidaknya 44px pada sebagian besar aksi utama. Form mempertahankan label, deskripsi error, validasi, dan pesan live region yang ada. Status memakai teks beserta ikon, bukan warna saja. Heading, fokus keyboard, kontras, dan ukuran target perlu tetap diperiksa setiap ada perubahan.

## Batas desain dan konten

Tampilan tidak mengubah kontrak server, validasi ketat, perhitungan harga, aturan ongkir, autentikasi, atau privasi tracking. Angka dan data outlet tetap berasal dari konfigurasi usaha; status verifikasi pending tetap ditampilkan. Klaim konfirmasi pemilik, foto usaha, hasil Lighthouse, dan hasil uji produksi hanya boleh ditambahkan setelah benar-benar tersedia.

## Asal adaptasi

Konsep nota dan label serta palet nila berasal dari eksplorasi desain Wiru. Beberapa tata letak editorial, kontrol pill, dan rel visual diadaptasi dari referensi desain rekan tim; implementasi final memakai aset dan warna proyek, tanpa menambahkan gambar eksternal. Detail lisensi aset proyek tercatat di `public/ATTRIBUTION.md`.
