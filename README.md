# Wiru Setrika

Landing page jasa setrika rumahan di Kecamatan Ngawen, Klaten. Karya untuk VibeIT 2026.

"Wiru" adalah lipatan rapi pada kain jarik, dikerjakan teliti sebelum kain dipakai.

## Yang sudah jalan
- Tarif, area antar-jemput, jam, kontak, FAQ dari Supabase
- Nota estimasi dan kirim ringkasan lewat WA
- Halaman `/tracking` (penjelasan tahap, status ditanyakan lewat WA)

## Belum
Booking berkode, pelacakan berkode, panel `/mitra`, Smart Care.

## Menjalankan
1. Buat proyek Supabase. Di SQL Editor jalankan `supabase/migrations/0001_init.sql`, lalu `supabase/seed.prod.sql` (proyek dev: `seed.dev.sql`, angkanya fiktif).
2. Salin `.env.example` menjadi `.env.local`, isi URL dan publishable key.
3. `npm install` lalu `npm run dev`.

Di Vercel, isi env **sebelum** deploy. Tanpa env, halaman yang ter-build hanya menampilkan "Tarif gagal dimuat". Paket Vercel Hobby khusus non-komersial.

Cek: `npm run lint && npm run typecheck && npm test && npm run build`

## Data
Semua data usaha ada di tabel `outlet_settings` dan `services`. Selama `verification_status = 'pending'`, situs menampilkan label "Data belum divalidasi pemilik". Setelah dicek pemilik:
`update outlet_settings set verification_status = 'verified';`

## Penggunaan AI
Dibangun dengan bantuan asisten AI. Catatan proses ada di `docs/vibe-coding/`.

## Tim
[Nama tim, anggota, dan kontribusi]
