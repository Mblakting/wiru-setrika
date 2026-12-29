# Storyboard dan naskah video VibeIT

Target durasi: **4 menit** (3–5 menit). Pembuka menampilkan logo resmi UII dan sekolah. Verifikasi nama tim sesuai formulir sebelum merekam. Bagian kalkulator umum dapat diambil dari produksi; booking dan panel mitra menggunakan fixture lokal yang aman, bukan transaksi uji di produksi.

| Waktu | Visual | Narasi |
|---|---|---|
| 00:00–00:20 | Logo UII dan SMK Negeri 2 Klaten, lalu judul Wiru Setrika. | “Kami tim Rafa Jaya dari SMK Negeri 2 Klaten: Rahmad Tegar Yurianto dan Raffa Agung Nugroho. Sebelum mengantar setrikaan, orang ingin tahu satu hal: habis berapa, dan kapan selesai? Wiru Setrika menjawabnya lewat satu nota.” |
| 00:20–00:45 | Beranda produksi, alamat Desa Senden, status jam, tarif. | “Wiru Setrika melayani jasa setrika saja, tanpa cuci. Nota dimulai dari tarif dan aturan layanan yang dikonfirmasi tim bersama pemilik usaha.” |
| 00:45–01:15 | Smart Care pilih katun dan kondisi sablon, masukkan berat, tekan “Pakai di nota”. | “Cek bahan memberi saran dari aturan perawatan. Untuk pilihan ini, berat dan catatan bakunya ikut masuk ke nota. Bahan sensitif diarahkan untuk ditanyakan kepada pemilik.” |
| 01:15–01:55 | Kalkulator 3,3 kg; bandingkan 10 km dengan 10,1 km; tampilkan subtotal, ongkir, total, estimasi. | “Nota menunjukkan rincian sebelum booking. Gratis sampai sepuluh kilometer; lebihnya seribu rupiah per kilometer lebih, tanpa dikali berat. Nilai booking dihitung ulang di server dan berat akhir ditimbang saat diterima.” |
| 01:55–02:25 | Fixture lokal: simpan booking, tampilkan kode dan pesan nota WhatsApp dengan link tracking. | “Pada fixture lokal, pesanan menghasilkan kode dan ringkasan WhatsApp yang memuat tautan pelacakan. Kode ada setelah tanda pagar, sehingga halaman publik tidak mengirim data pribadi pelanggan.” |
| 02:25–03:00 | Fixture lokal `/mitra`, majukan status, buka pesan WhatsApp kontekstual. | “Panel staf mengubah status satu tahap. Pesan WhatsApp menyesuaikan status dan cara pengambilan agar kabar yang diterima pelanggan jelas.” |
| 03:00–03:35 | Tracking `#KODE`, tunjukkan timeline tanpa identitas pelanggan. | “Pelanggan memantau tahap dengan kode. Nama, nomor WhatsApp, alamat, dan catatan tidak ditampilkan di tracking publik.” |
| 03:35–04:00 | Diff review, hasil test, catatan RLS/cron yang dilaporkan tim, lalu kembali ke identitas tim. | “AI membantu kami membangun dan mengaudit. Kami yang mewawancarai pemilik usaha, menetapkan aturan layanan, meninjau hasil, dan memutuskan apa yang masuk. Hasilnya: 33 tes lulus, data pelanggan dikunci RLS, dan penghapusan otomatis terjadwal sudah berjalan. Terima kasih.” |

## Catatan verifikasi

- Tim melaporkan pengecekan produksi pada 29 Desember 2026: 9/9 rute publik HTTP 200, health `{"ok":true}`, RLS teruji, dan cron aktif dengan run `succeeded`.
- Unit test 33/33 dan build lokal lulus. Jika menyebut angka, tampilkan output terbaru yang benar-benar diperoleh.
- Jangan tampilkan nama pemilik sebelum izin publikasinya dikonfirmasi. Jangan buat booking uji di produksi.
- Video YouTube final: [Lengkapi oleh tim: URL YouTube final].