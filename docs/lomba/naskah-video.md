# Storyboard dan naskah video VibeIT

Target durasi: **4 menit** (batas lomba 3â€“5 menit). Situs produksi yang diperiksa dengan GET read-only pada 28 Desember 2026: https://wiru-setrika.vercel.app/. Deployment tersebut belum tentu memuat perubahan repo terbaru. Ganti instruksi dalam kurung siku setelah produksi. Rekam hanya fitur dan hasil yang benar-benar tersedia; bila akun produksi atau perubahan repo belum tersedia, sebutkan keterbatasannya dengan jelas. Jangan tampilkan data pelanggan, alamat lengkap, email, password, key, atau dashboard yang memuat secret.

| Waktu | Visual | Narasi |
|---|---|---|
| 00:00â€“00:25 | Logo UII dan SMK Negeri 2 Klaten berdampingan. Nama tim yang sudah dicocokkan dengan formulir dan semua anggota terdaftar. Buka https://wiru-setrika.vercel.app/ hanya jika screenshot sesuai dengan halaman live saat rekaman; perubahan branch redesign baru terlihat setelah deploy. | â€œHalo, kami tim yang terdaftar untuk VibeIT 2026 dari SMK Negeri 2 Klaten: Rahmad Tegar Yurianto dan Raffa Agung Nugroho. Ini Wiru Setrika.â€ |
| 00:25â€“00:55 | Beranda versi yang benar-benar live; tunjukkan header, nota kalkulator, nama, area Ngawen, dan tarif. Beri label hipotesis jika menyebut kebutuhan pelanggan. | â€œWiru berarti lipatan rapi pada kain jarik. Catatan awal menyebut jasa setrika saja di Ngawen dengan tarif empat ribu rupiah per kilogram dan area seluruh Klaten. Kami belum mengklaim bahwa wawancara membuktikan pertanyaan pelanggan tertentu: kebutuhan soal tarif dan pelacakan masih hipotesis.â€ |
| 00:55â€“01:35 | Kalkulator, ubah berat, buka nota; perlihatkan biaya/durasi dan rumus ongkir. | â€œPelanggan bisa melihat perkiraan sebelum mengantar. Minimum yang diprogram tiga kilogram, perkiraan tiga jam per kilogram, dengan proses pukul tujuh pagi sampai tujuh malam. Estimasi ongkir gratis sampai sepuluh kilometer, lalu seribu rupiah untuk setiap kilometer lebih. Aturan rinci ini masih menunggu konfirmasi pemilik.â€ |
| 01:35â€“02:15 | Isi form booking dengan data demo yang dibuat khusus; tampilkan kode, tombol nota WhatsApp, salin link; buka `/tracking#KODE`. | â€œJika backend aktif, booking dihitung ulang di server dan menghasilkan kode acak. Tautan memakai fragment setelah tanda pagar. Kode tidak dikirim sebagai bagian permintaan halaman; endpoint hanya mengembalikan tahap, item, metode antar, estimasi waktu, dan timeline. Nama, nomor WhatsApp, alamat, serta catatan tidak muncul di pelacakan publik.â€ |
| 02:15â€“02:40 | `/smart-care`: pilih bahan dan kondisi, tampilkan saran. | â€œSmart Care adalah panduan berbasis aturan sederhana. Untuk bahan halus atau kondisi tertentu, aplikasi menyarankan bertanya dulu. Ini bukan diagnosis dan label perawatan pakaian tetap yang utama.â€ |
| 02:40â€“03:10 | Perlihatkan halaman login mitra. Jika tersedia, rekam akun non-staf ditolak lalu akun staf demo membuka daftar. Sensor semua data. | â€œPanel mitra memakai Supabase Auth dan kebijakan RLS. User tanpa role staf ditolak; staf dapat mengubah tahap pesanan satu langkah dan perubahan dicatat. Demo ini hanya boleh direkam setelah diuji pada konfigurasi yang benar. Jika produksi belum siap, tunjukkan kode atau lingkungan lokal dan katakan bahwa uji produksi belum dilakukan.â€ |
| 03:10â€“03:40 | Editor dengan potongan diff yang aman: schema Zod, RLS, header CSP, test output aktual. Jangan tampilkan file env. | â€œProses VibeCoding kami iteratif: PRD dan aturan, prototipe, tinjauan, lalu perbaikan. AI membantu menyusun dan mengubah kode; keputusan aturan usaha, tinjauan diff, konfirmasi pemilik, dan penerimaan akhir tetap tanggung jawab tim. Kami mencatat prompt dan bugfix agar proses dapat ditinjau. Tampilkan hanya hasil pemeriksaan yang benar-benar lulus.â€ |
| 03:40â€“04:00 | Kembali ke beranda, logo sekolah dan UII, nama anggota, dampak yang diharapkan. | â€œKami berharap nota yang transparan dan alur pesanan yang ringkas dapat membantu usaha setrika rumahan menerima pesanan dengan lebih jelas. Manfaat tersebut masih perlu diuji bersama pemilik dan pelanggan. Terima kasih.â€ |

## Pemeriksaan sebelum render

- GET read-only 28 Desember 2026: beranda, tracking, smart-care, mitra/login, health, icon, Open Graph image, robots, dan sitemap semuanya HTTP 200; `/api/health` mengembalikan `{"ok":true}`. Ini bukan uji alur booking/login produksi. Beranda live saat itu masih menampilkan copy hero versi lama dan Twitter card `summary`.
- Perubahan source setelah deployment harus dipublish dan dicek ulang sebelum ditampilkan sebagai fitur live; jangan menyamakan tes lokal dengan deployment.

- Pastikan pembuka berisi logo UII, logo SMK Negeri 2 Klaten, nama tim resmi, dan semua anggota resmi.
- Pastikan nama tim dan seluruh anggota cocok dengan formulir sebelum merekam. Susunan akhir masih belum dikonfirmasi; jangan menambah nama dari asumsi.
- Gunakan booking demo, bukan data orang sungguhan. Pastikan link, akun, dan semua URL yang direkam aman dibagikan.
- Tampilkan output tes terbaru dan status deployment sebenarnya. Jangan memakai skor Lighthouse yang belum diukur.
- Pastikan durasi final 3â€“5 menit, musik/aset memiliki izin, dan video berstatus Public atau Unlisted agar bisa dibuka panitia.

## Pitch 60â€“90 detik untuk Expo UII (7 Januari 2027)

â€œKami tim Wiru Setrika dari SMK Negeri 2 Klaten. Wiru Setrika adalah rancangan landing page dan alur booking untuk jasa setrika rumahan di Ngawen, Klaten. Catatan awal usaha menyebut tarif setrika Rp4.000 per kilogram dan area seluruh Klaten; kebutuhan pelanggan lain serta aturan rinci masih kami tandai sebagai hipotesis sampai pemilik mengonfirmasi.

Pelanggan dapat menghitung perkiraan biaya sebelum antar, melihat saran perawatan bahan berbasis aturan, dan melacak status dengan kode tanpa menampilkan data pribadi. Panel mitra menggunakan login staf dan RLS Supabase. Kami menggunakan AI secara iteratif untuk membantu implementasi dan audit; tim meninjau perubahan, menguji hasil, dan bertanggung jawab atas klaim yang disampaikan. Hasil yang sudah kami buktikan saat ini adalah uji lokal; pengujian produksi akan kami nyatakan hanya setelah benar-benar dilakukan. Terima kasih.â€
