# Storyboard dan naskah video VibeIT

Target durasi: **4 menit** (rentang 3–5 menit). Rekam alur pada versi yang benar-benar tersedia di preview atau lingkungan lokal yang aman. Jangan membuat booking uji di produksi. Gunakan fixture yang jelas sebagai data demo, sensor data sensitif, dan cocokkan identitas tim dengan formulir resmi sebelum rekaman.

| Waktu | Visual | Narasi |
|---|---|---|
| 00:00–00:20 | Logo UII dan SMK Negeri 2 Klaten, nama tim dan anggota sesuai formulir. Tampilkan judul Wiru Setrika. | “Kami tim [nama tim resmi] dari SMK Negeri 2 Klaten. Ini Wiru Setrika, cara sederhana untuk melihat perkiraan biaya jasa setrika sebelum mengirim pakaian.” |
| 00:20–00:45 | Beranda: alamat Desa Senden, layanan setrika tanpa cuci, dan nota. | “Warga dapat melihat sejak awal bahwa layanan ini khusus setrika. Nota memperlihatkan biaya dan perkiraan waktu sebelum pelanggan melanjutkan pesanan.” |
| 00:45–01:15 | Smart Care: pilih katun dan kondisi sablon, masukkan berat, pilih “Pakai di nota”; buka nota dengan catatan bahan. | “Kalau ragu dengan bahan, Smart Care memberi panduan dari aturan perawatan. Untuk pilihan yang sesuai, berat dan catatan singkatnya bisa diteruskan ke nota. Saran ini bukan diagnosis; label pakaian tetap menjadi acuan.” |
| 01:15–01:55 | Nota: tunjukkan 10 km gratis lalu 10,1 km dan biaya tambahan; perlihatkan total, berat, dan estimasi selesai. | “Perhitungannya terbuka: antar-jemput sampai sepuluh kilometer gratis. Lebihnya dikenai seribu rupiah per kilometer lebih, tanpa dikali berat. Server menghitung ulang nilai saat booking dan berat akhir ditimbang saat pakaian diterima.” |
| 01:55–02:25 | Isi booking dengan fixture, tampilkan kode dan pesan WhatsApp yang berisi tautan tracking. | “Setelah data contoh dikirim ke layanan uji, booking memberi kode dan ringkasan WhatsApp. Tautan pelacakan memakai kode setelah tanda pagar, sehingga kode diproses di browser.” |
| 02:25–03:00 | Panel mitra pada fixture: ubah satu tahap lalu buka pesan WhatsApp kontekstual. | “Di panel mitra, staf mengubah status satu tahap. Pesan WhatsApp menyesuaikan tahap dan metode pengambilan supaya pelanggan mendapat kabar yang jelas.” |
| 03:00–03:35 | Buka `/tracking#KODE` dengan fixture; tampilkan tahap dan timeline tanpa identitas pelanggan. | “Pelanggan dapat memeriksa tahap dengan kode. Halaman publik tidak menampilkan nama, nomor WhatsApp, alamat, atau catatan.” |
| 03:35–04:00 | Potongan diff dan output tes lokal terbaru, lalu kembali ke identitas tim. | “Kami memakai AI untuk membantu implementasi dan audit, lalu meninjau temuannya bersama manusia. Kami menyampaikan hasil lokal sebagai hasil lokal dan hanya menyebut hasil produksi setelah benar-benar diuji. Terima kasih.” |

## Pemeriksaan sebelum render

- Gunakan URL preview atau lingkungan yang memang berisi fixture; jangan kirim booking uji ke produksi.
- Cek ulang apakah panel mitra dan tracking dalam video berasal dari data demo yang aman.
- Tampilkan hanya output tes terbaru yang benar-benar lulus. Jangan tampilkan skor Lighthouse sebelum diukur.
- Pastikan nama tim, anggota, logo, dan izin aset cocok dengan ketentuan panitia.
- Periksa durasi akhir 3–5 menit, status YouTube Public/Unlisted, dan akses URL melalui mode incognito.
