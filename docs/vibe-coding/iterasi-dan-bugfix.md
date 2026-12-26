# Iterasi dan bugfix (hanya kejadian nyata)

| Gejala | Penyebab | Perbaikan | Bukti |
|---|---|---|---|
| Booking antar-jemput tanpa zona bisa lolos | CHECK yang bernilai NULL dianggap lolos | `coalesce` sebelum `btrim` | Uji insert ditolak |
| Catatan status lama terbawa ke tahap berikutnya | Trigger tidak mereset `status_note` | Reset saat status berubah | Uji SQL |
| Situs menulis tahap "Dicuci" padahal jasa setrika saja | Spesifikasi awal mengasumsikan laundry | 4 tahap setrika | Render halaman |
| Jepitan terbaca sebagai ikon jeda | Dua batang sejajar | Label dengan benang dan lubang | Render halaman |
| Ikon "Diterima" mirip "Dikemas" | Dua ikon kotak | ClipboardCheck untuk Diterima | Render halaman |
| Smart Care buntu di langkah 3 saat harga kosong | Tombol aktif tetapi form menolak | Lanjut ke hasil dengan "tanyakan lewat WA" | Tinjauan kode, belum diuji di browser |
