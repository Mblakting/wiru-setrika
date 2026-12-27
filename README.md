# Wiru Setrika

Landing page jasa setrika rumahan di Kecamatan Ngawen, Klaten. Karya untuk VibeIT 2026.

"Wiru" adalah lipatan rapi pada kain jarik, dikerjakan teliti sebelum kain dipakai.

## Masalah
Dari catatan pemilik (`docs/riset/wawancara.md`): usaha menjual jasa setrika Rp4.000/kg untuk seluruh Klaten dan belum punya nama usaha. Masalah pelanggan yang lain (menanyakan tarif, status, dan keamanan bahan) masih **hipotesis** yang belum dikonfirmasi.

## Demo
- Situs: [isi URL]
- Video: [isi URL]

## Fitur
- Tarif, area, jam, kontak, dan FAQ dari Supabase
- Nota estimasi: minimal 3 kg, ± 3 jam per kg, disetrika 07.00-19.00, order diterima 24 jam
- Ongkir gratis sampai 10 km, lebih jauh Rp1.000 per km
- Booking berkode 8 karakter, total dihitung ulang di server
- Pelacakan `/tracking#KODE` tanpa menampilkan data pribadi
- Panel `/mitra` berlogin untuk mengubah tahap
- `/smart-care` "Cek Sebelum Setrika", saran berbasis aturan (bukan machine learning)

## Arsitektur
```mermaid
flowchart LR
  P[Pelanggan] --> N[Next.js]
  N -- baca tarif, publishable key --> DB[(Supabase Postgres + RLS)]
  N -- /api/bookings dan /api/track, secret key --> DB
  M[Staf /mitra] -- login Supabase Auth --> N
  N -- sesi staf, tunduk RLS --> DB
  P -. kirim nota .-> WA[WhatsApp]
```

## Akses data (RLS)
| Tabel | Publik | Login non-staf | Staf | Server |
|---|---|---|---|---|
| `outlet_settings` | baca | baca | baca | penuh |
| `services` | baca yang aktif | baca yang aktif | baca yang aktif | penuh |
| `bookings` | tidak ada | 0 baris | baca, ubah status | penuh |
| `booking_status_logs` | tidak ada | 0 baris | baca | penuh |
| `rate_limits` | tidak ada | tidak ada | tidak ada | penuh |

## Aturan Smart Care
| Jawaban | Saran |
|---|---|
| Sutra, brokat, atau tipis | Tanya dulu lewat WA |
| Sprei atau sarung bantal | Tanya dulu lewat WA |
| Pakaian pesta atau berpayet (bahan apa pun) | Tanya dulu lewat WA |
| Katun, batik, jeans dengan kondisi lain | Setrika kiloan, disertai tips sesuai bahan dan kondisi |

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

### Ongkir
`seed.prod.sql` mengisi Rp1.000 per km di atas 10 km (`delivery_rate_per_kg = false`). Angka ini belum dikonfirmasi pemilik. Teks FAQ soal ongkir ada di `outlet_settings.faqs`, ubah juga bila tarifnya berubah.

Jadwal pembersihan rate limit boleh ditambahkan:
```sql
select cron.schedule('hapus-rate-limit', '0 * * * *', 'select public.prune_rate_limits()');
```

Publishable dan secret key dikirim di header `apikey`, sesuai [dokumen Supabase](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys).

Di Vercel, isi env **sebelum** deploy. Paket Vercel Hobby khusus non-komersial.

Cek: `npm run lint && npx tsc --noEmit && npm test && npm run build`

## Status uji (27 Des)
Lint, tipe, unit test, dan build dijalankan. Alur booking, pelacakan, dan `/mitra` diuji di PostgreSQL 16 lokal dengan server tiruan untuk REST dan Auth Supabase. **Belum** diuji di Supabase asli, Vercel, atau HP asli.

| Ukuran | Target | Hasil |
|---|---|---|
| Lighthouse mobile, Performance | 85 | belum diukur |
| Lighthouse mobile, Accessibility | 95 | belum diukur |
| Booking oleh 3 orang baru | 60 detik | belum diuji |
| Baris `bookings` terbaca publishable key di Supabase asli | 0 | belum diuji |

## Data
Semua data usaha ada di tabel `outlet_settings` dan `services`. Selama `verification_status = 'pending'`, situs menampilkan label "Data belum divalidasi pemilik". Setelah dicek pemilik:
`update outlet_settings set verification_status = 'verified';`

## Penggunaan AI
Dibangun dengan bantuan Claude (commit tercatat atas nama Claude). Aset dan lisensi ada di `public/ATTRIBUTION.md`. Catatan proses ada di `docs/vibe-coding/`.

## Tim
[Nama tim, anggota, dan kontribusi]
