# Wiru Setrika

Landing page jasa setrika rumahan di Kecamatan Ngawen, Klaten. Karya untuk VibeIT 2026.

"Wiru" adalah lipatan rapi pada kain jarik, dikerjakan teliti sebelum kain dipakai.

## Fitur
- Tarif, area, jam, kontak, dan FAQ dari Supabase
- Nota estimasi: minimal 3 kg, ± 3 jam per kg, disetrika 07.00-19.00, order diterima 24 jam
- Booking berkode 8 karakter (`POST /api/bookings`, total dihitung ulang di server)
- Pelacakan `/tracking#KODE` tanpa menampilkan data pribadi
- Panel `/mitra` berlogin untuk mengubah tahap
- `/smart-care` "Cek Sebelum Setrika", saran berbasis aturan (bukan machine learning)

## Menjalankan
1. Buat proyek Supabase. Di SQL Editor jalankan berurutan `0001_init.sql`, `0002_wiru_rules.sql`, lalu `seed.prod.sql` (proyek dev: `seed.dev.sql`, angkanya fiktif).
2. Salin `.env.example` menjadi `.env.local` dan isi keempatnya. `RATE_LIMIT_SALT` berupa teks acak panjang. Tanpa `SUPABASE_SECRET_KEY` dan salt, booking dan pelacakan nonaktif.
3. `npm install` lalu `npm run dev`.

### Akun staf
Matikan pendaftaran mandiri (Authentication > Sign In / Providers), buat user di Authentication > Users, lalu:
```sql
update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"staff"}'
where email = 'EMAIL_STAF';
```

### Hapus data lama (wajib sebelum situs dipakai)
Form booking menjanjikan data dihapus 30 hari setelah selesai atau batal. Janji itu baru jalan setelah jadwal ini dibuat (aktifkan ekstensi `pg_cron` dulu):
```sql
select cron.schedule('hapus-booking-lama', '0 2 * * *', 'select public.purge_old_bookings()');
```

### Ongkir di atas 10 km (belum diputuskan pemilik)
Selama kosong, situs menulis "dikonfirmasi lewat WA". Setelah pemilik memilih, jalankan salah satu:
```sql
update outlet_settings set delivery_rate_per_kg = false; -- Rp1.000 x km lebih
update outlet_settings set delivery_rate_per_kg = true;  -- Rp1.000 x km lebih x kg
```

Di Vercel, isi env **sebelum** deploy. Paket Vercel Hobby khusus non-komersial.

Cek: `npm run lint && npx tsc --noEmit && npm test && npm run build`

## Status uji (27 Des)
Lint, tipe, unit test, dan build dijalankan. Alur booking, pelacakan, dan `/mitra` diuji di PostgreSQL 16 lokal dengan server tiruan untuk REST dan Auth Supabase. **Belum** diuji di Supabase asli, Vercel, atau HP asli.

## Data
Semua data usaha ada di tabel `outlet_settings` dan `services`. Selama `verification_status = 'pending'`, situs menampilkan label "Data belum divalidasi pemilik". Setelah dicek pemilik:
`update outlet_settings set verification_status = 'verified';`

## Penggunaan AI
Dibangun dengan bantuan asisten AI. Catatan proses ada di `docs/vibe-coding/`.

## Tim
[Nama tim, anggota, dan kontribusi]
