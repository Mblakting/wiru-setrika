# Storyboard dan naskah video VibeIT

Target durasi: **4 menit** (batas lomba 3–5 menit). Situs produksi yang diperiksa dengan GET read-only pada 28 Desember 2026: https://wiru-setrika.vercel.app/. Deployment tersebut belum tentu memuat perubahan repo terbaru. Ganti instruksi dalam kurung siku setelah produksi. Rekam hanya fitur dan hasil yang benar-benar tersedia; bila akun produksi atau perubahan repo belum tersedia, sebutkan keterbatasannya dengan jelas. Jangan tampilkan data pelanggan, alamat lengkap, email, password, key, atau dashboard yang memuat secret.

| Waktu | Visual | Narasi |
|---|---|---|
| 00:00–00:25 | Logo UII dan SMK Negeri 2 Klaten berdampingan. Nama tim yang sudah dicocokkan dengan formulir dan semua anggota terdaftar. Buka https://wiru-setrika.vercel.app/ hanya jika screenshot sesuai dengan halaman live saat rekaman. | “Halo, kami tim yang terdaftar untuk VibeIT 2026 dari SMK Negeri 2 Klaten: Rahmad Tegar Yurianto dan Raffa Agung Nugroho. Ini Wiru Setrika.” |
| 00:25–00:55 | Beranda; tunjukkan nama, area Ngawen, tarif. Beri label hipotesis jika menyebut kebutuhan pelanggan. | “Wiru berarti lipatan rapi pada kain jarik. Catatan awal menyebut jasa setrika saja di Ngawen dengan tarif empat ribu rupiah per kilogram dan area seluruh Klaten. Kami belum mengklaim bahwa wawancara membuktikan pertanyaan pelanggan tertentu: kebutuhan soal tarif dan pelacakan masih hipotesis.” |
| 00:55–01:35 | Kalkulator, ubah berat, buka nota; perlihatkan biaya/durasi dan rumus ongkir. | “Pelanggan bisa melihat perkiraan sebelum mengantar. Minimum yang diprogram tiga kilogram, perkiraan tiga jam per kilogram, dengan proses pukul tujuh pagi sampai tujuh malam. Estimasi ongkir gratis sampai sepuluh kilometer, lalu seribu rupiah untuk setiap kilometer lebih. Aturan rinci ini masih menunggu konfirmasi pemilik.” |
| 01:35–02:15 | Isi form booking dengan data demo yang dibuat khusus; tampilkan kode, tombol nota WhatsApp, salin link; buka `/tracking#KODE`. | “Jika backend aktif, booking dihitung ulang di server dan menghasilkan kode acak. Tautan memakai fragment setelah tanda pagar. Kode tidak dikirim sebagai bagian permintaan halaman; endpoint hanya mengembalikan tahap, item, metode antar, estimasi waktu, dan timeline. Nama, nomor WhatsApp, alamat, serta catatan tidak muncul di pelacakan publik.” |
| 02:15–02:40 | `/smart-care`: pilih bahan dan kondisi, tampilkan saran. | “Smart Care adalah panduan berbasis aturan sederhana. Untuk bahan halus atau kondisi tertentu, aplikasi menyarankan bertanya dulu. Ini bukan diagnosis dan label perawatan pakaian tetap yang utama.” |
| 02:40–03:10 | Perlihatkan halaman login mitra. Jika tersedia, rekam akun non-staf ditolak lalu akun staf demo membuka daftar. Sensor semua data. | “Panel mitra memakai Supabase Auth dan kebijakan RLS. User tanpa role staf ditolak; staf dapat mengubah tahap pesanan satu langkah dan perubahan dicatat. Demo ini hanya boleh direkam setelah diuji pada konfigurasi yang benar. Jika produksi belum siap, tunjukkan kode atau lingkungan lokal dan katakan bahwa uji produksi belum dilakukan.” |
| 03:10–03:40 | Editor dengan potongan diff yang aman: schema Zod, RLS, header CSP, test output aktual. Jangan tampilkan file env. | “Proses VibeCoding kami iteratif: PRD dan aturan, prototipe, tinjauan, lalu perbaikan. AI membantu menyusun dan mengubah kode; keputusan aturan usaha, tinjauan diff, konfirmasi pemilik, dan penerimaan akhir tetap tanggung jawab tim. Kami mencatat prompt dan bugfix agar proses dapat ditinjau. Tampilkan hanya hasil pemeriksaan yang benar-benar lulus.” |
| 03:40–04:00 | Kembali ke beranda, logo sekolah dan UII, nama anggota, dampak yang diharapkan. | “Kami berharap nota yang transparan dan alur pesanan yang ringkas dapat membantu usaha setrika rumahan menerima pesanan dengan lebih jelas. Manfaat tersebut masih perlu diuji bersama pemilik dan pelanggan. Terima kasih.” |

## Pemeriksaan sebelum render

- GET read-only 28 Desember 2026: beranda, tracking, smart-care, mitra/login, health, icon, Open Graph image, robots, dan sitemap semuanya HTTP 200; `/api/health` mengembalikan `{"ok":true}`. Ini bukan uji alur booking/login produksi. Beranda live saat itu masih menampilkan copy hero versi lama dan Twitter card `summary`.
- Perubahan source setelah deployment harus dipublish dan dicek ulang sebelum ditampilkan sebagai fitur live; jangan menyamakan tes lokal dengan deployment.

- Pastikan pembuka berisi logo UII, logo SMK Negeri 2 Klaten, nama tim resmi, dan semua anggota resmi.
- Pastikan nama tim dan seluruh anggota cocok dengan formulir sebelum merekam. Susunan akhir masih belum dikonfirmasi; jangan menambah nama dari asumsi.
- Gunakan booking demo, bukan data orang sungguhan. Pastikan link, akun, dan semua URL yang direkam aman dibagikan.
- Tampilkan output tes terbaru dan status deployment sebenarnya. Jangan memakai skor Lighthouse yang belum diukur.
- Pastikan durasi final 3–5 menit, musik/aset memiliki izin, dan video berstatus Public atau Unlisted agar bisa dibuka panitia.

## Pitch 60–90 detik untuk Expo UII (7 Januari 2027)

“Kami tim Wiru Setrika dari SMK Negeri 2 Klaten. Wiru Setrika adalah rancangan landing page dan alur booking untuk jasa setrika rumahan di Ngawen, Klaten. Catatan awal usaha menyebut tarif setrika Rp4.000 per kilogram dan area seluruh Klaten; kebutuhan pelanggan lain serta aturan rinci masih kami tandai sebagai hipotesis sampai pemilik mengonfirmasi.

Pelanggan dapat menghitung perkiraan biaya sebelum antar, melihat saran perawatan bahan berbasis aturan, dan melacak status dengan kode tanpa menampilkan data pribadi. Panel mitra menggunakan login staf dan RLS Supabase. Kami menggunakan AI secara iteratif untuk membantu implementasi dan audit; tim meninjau perubahan, menguji hasil, dan bertanggung jawab atas klaim yang disampaikan. Hasil yang sudah kami buktikan saat ini adalah uji lokal; pengujian produksi akan kami nyatakan hanya setelah benar-benar dilakukan. Terima kasih.”
