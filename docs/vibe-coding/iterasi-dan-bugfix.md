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
| Akun non-staf meninggalkan sesi di cookie | Redirect tanpa keluar | `signOut` sebelum redirect | Uji browser lokal |
| Gagal ubah status menghilangkan filter | Redirect tanpa `status` | Filter dikirim bersama form | Uji browser lokal |
