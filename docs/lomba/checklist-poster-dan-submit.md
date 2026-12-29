# Checklist poster, surat pernyataan, dan submit

## Poster PDF

- [ ] Cocokkan ukuran halaman dengan instruksi panitia. E-GuideBook yang tersedia menyebut PDF maksimum 10 MB, tetapi tidak menyebut ukuran A3.
- [ ] Simpan bukti pengumuman resmi ukuran poster A3 bila panitia mengumumkannya di kanal lain; jangan menyimpulkan A3 tanpa bukti.
- [ ] Logo UII dan logo SMK Negeri 2 Klaten berada di kiri atas; gunakan aset resmi sesuai aturan pemakaian.
- [ ] Foto dan nama setiap anggota sesuai formulir dan memiliki izin publikasi.
- [ ] Nama tim, sekolah, dan semua anggota berada di kiri bawah.
- [ ] Dua QR di kanan bawah: GitHub `https://github.com/Mblakting/wiru-setrika` dan video YouTube final. Cantumkan URL demo `https://wiru-setrika.vercel.app/` sebagai teks.
- [ ] Beri label QR, pindai dari preview/hasil cetak dengan HP lain, dan cek tautan tanpa login.
- [ ] Samakan angka dan klaim pada poster dengan kode dan hasil yang benar-benar diverifikasi.

## Surat Pernyataan

- [ ] Unduh template melalui kanal panitia resmi.
- [ ] Lengkapi dan tanda tangani empat poin dalam template; cocokkan identitas dan pernyataan keaslian.
- [ ] Ungkapkan penggunaan AI dan atribusi aset secara jujur.
- [ ] Pastikan kesediaan hadir di Expo UII pada **Kamis, 7 Januari 2027**, Auditorium Prof. DR. K.H. Abdulkahar Muzakir, UII, Yogyakarta.

## Pemeriksaan layanan dan submit

- [ ] Di Supabase SQL Editor, periksa `outlet_settings` serta `services` dan konfirmasi status `verified`.
- [ ] Periksa `cron.job` untuk `hapus-booking-lama` dan `hapus-rate-limit`, termasuk kolom `active` dan jadwal. Jangan klaim retensi otomatis aktif sebelum dicek.
- [ ] Pastikan GitHub publik, URL demo, poster, surat, dan video dapat dibuka tanpa permintaan akses.
- [ ] Pastikan video YouTube Public atau Unlisted dan QR menuju video yang sama.
- [ ] Kirim Google Form sebelum **Kamis, 31 Desember 2026 pukul 23.00 WIB**; targetkan lebih awal.
- [ ] Simpan bukti submit dan salinan final semua berkas.

## Pemeriksaan ulang setelah deploy

Jalankan ulang `verify-prod.ps1`, uji booking/nota WhatsApp, tracking `#KODE`, login staf dan penolakan non-staf di HP asli, lalu ukur Lighthouse Mobile. Tes ini belum dianggap lulus hanya dari GET read-only atau build lokal.
