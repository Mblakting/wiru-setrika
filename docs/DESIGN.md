# DESIGN: Nota, label, dan lurik

## Arah dan alasan desain

Produk ini membantu pelanggan jasa setrika rumahan di Desa Senden, Kecamatan Ngawen, Klaten memahami perkiraan biaya sebelum mengirim pakaian. Karakternya rapi, terus terang, dan hangat.

Nota adalah momen utama karena menjawab pertanyaan praktis pelanggan: berapa biaya, bagaimana pengambilan, dan kapan perkiraan selesai. Label dan tali jemuran memberi bahasa visual yang menghubungkan empat tahap tracking dengan proses pakaian. Lurik menjadi tanda kecil khas pada nota dan beberapa kartu hasil; navigasi, latar, dan tombol tetap tenang supaya isi lebih mudah dipindai.

Teks menyebut fakta spesifik, bukan slogan. Angka layanan bersumber dari data outlet; tidak ada testimoni, jumlah pelanggan, atau foto outlet yang direka. Smart Care selalu disebut sebagai panduan berbasis aturan, bukan AI atau diagnosis.

## Warna dan tipografi

Token diimplementasikan lewat Tailwind CSS v4 dalam `src/app/globals.css`.

| Token | Nilai | Pemakaian |
|---|---|---|
| `bg` | `#FAFAFC` | Latar halaman |
| `surface` | `#FFFFFF` | Nota, kartu, dan input |
| `sunken` | `#F4F6F8` | Bidang sekunder dan state pilihan |
| `line` | `#E4E8EC` | Pemisah |
| `line-strong` | `#7A8892` | Batas kontrol |
| `ink` | `#16222B` | Teks utama |
| `ink-2` | `#44535E` | Teks sekunder |
| `muted` | `#56646E` | Keterangan |
| `nila` | `#1F4E86` | Aksi utama dan fokus |
| `nila-hover` | `#183F6D` | Hover aksi |
| `nila-tint` | `#F1F5FA` | Penekanan ringan |
| `danger` | `#A2302A` | Error |

Bricolage Grotesque dipakai untuk judul dan Plus Jakarta Sans untuk isi. Keduanya dipasang lokal lewat paket yang sudah ada. Harga, berat, jarak, dan kode memakai angka tabular. Fokus keyboard terlihat; gerak mengikuti `prefers-reduced-motion`.

## Layout dan interaksi

Kontainer berhenti melebar pada 1280px. Pada HP, tombol sekunder navigasi berada di menu header dan nota dinaikkan dekat layar pertama. Pada layar lebar, ringkasan layanan dan nota berbagi area. Katalog memakai baris harga agar satuan, minimum, durasi, dan tarif mudah dibandingkan; filter kategori hanya muncul bila ada lebih dari satu kategori layanan.

- **Nota:** subtotal tiap baris, ongkir, total besar, perkiraan selesai, dan cara hitung berada dalam kartu bergaris lurik.
- **Booking:** form merupakan langkah berikutnya dalam kartu yang sama. Nilai form tinggal di state memori agar kembali ke nota tidak menghapus isian; PII tidak disimpan ke storage browser.
- **Tracking:** kode dibersihkan di browser, termasuk saat ditempel dari URL atau fragment. API tetap menerima payload strict berisi `{ code }` saja.
- **Smart Care:** satu pertanyaan per langkah. Hanya pilihan yang tidak meminta konfirmasi bisa membawa kode allowlist, berat, dan catatan baku ke nota. Pilihan sensitif mengarahkan pelanggan bertanya kepada pemilik.
- **Panel mitra:** login staf dan RLS dipertahankan. Tombol Keluar staf menggunakan Server Action `signOut`; Route Handler `/mitra/keluar` khusus untuk guard sesi non-staf.
- **Status validasi:** aside “Data belum divalidasi pemilik” hanya tampil bila `verification_status === "pending"`; data verified tidak menampilkan banner itu.

## Bahasa transparansi

Kalkulator menjelaskan hitung ulang server, penimbangan ulang, ongkir, dan privasi tracking. Tim melaporkan pada 29 Desember 2026 bahwa `hapus-booking-lama` (`0 2 * * *` UTC) dan `hapus-rate-limit` (`0 * * * *`) di Supabase produksi `active = true` dengan run terakhir `succeeded`; detail command tidak disalin karena tidak perlu dipublikasikan.

## Atribusi dan inspirasi pola

Katalog ke aksi, ringkasan transaksi, dan akses cek pesanan adalah pola UX e-commerce umum. Implementasi ini tidak menyalin kode, logo, foto, ilustrasi, atau aset merek pihak ketiga. Blok identitas, lipatan bersudut, lurik, warna nila, dan bahasa layanan dibuat khusus untuk Wiru Setrika. Lisensi paket langsung tercatat di [`../public/ATTRIBUTION.md`](../public/ATTRIBUTION.md).