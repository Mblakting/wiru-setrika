# PRD: Wiru Setrika, landing page jasa setrika (VibeIT 2026)

## 1. Metadata Dokumen

| Item | Isi |
|---|---|
| Status | Draft inisiasi, data mitra belum divalidasi pemilik |
| Tanggal inisiasi | Sabtu, 26 Desember 2026 |
| Versi | 0.2 |
| Owner / Lead | Rahmad Tegar Yurianto, XII PPLG B, SMKN 2 Klaten |
| Anggota | [isi sesuai formulir pendaftaran] |
| Nama usaha | Wiru Setrika (nama baru, diambil dari wiru: lipatan rapi pada kain jarik) |
| Mitra | Usaha rumahan di Kecamatan Ngawen, Klaten. Pemilik dan hubungannya dengan tim: [isi apa adanya] |
| Data dari pemilik (26 Des) | Setrika saja Rp4.000/kg, antar-jemput seluruh Klaten, WA +62 815-5369-0671 |
| Belum diketahui | Lama pengerjaan, minimal kg, pembulatan, ongkir, arti "buka 24 jam" |
| Tujuan 1 | Menang VibeIT 2026: Vibe Coding Landing Page UMKM (Informatika UII) |
| Tujuan 2 | Portofolio rekayasa yang matang untuk bekal studi D4 TRPL SV UGM / D4 TRO SV UNDIP |

### Cek sebelum coding (hari ini)

1. **Tim harus sudah terdaftar.** Pendaftaran VibeIT berlangsung 9 sampai 20 Desember 2026 dan sudah tutup. Anggota yang bergabung harus sama dengan formulir. Perubahan susunan anggota hanya bisa dengan persetujuan panitia.
2. **Poster A3** berasal dari pembaruan panitia dan tidak tercantum di E-Guidebook. Simpan tangkapan layar pengumumannya.
3. **Aturan teknis objek UMKM dan penilaian** menurut bagian Penutup guidebook masih bisa ditambah. Pantau kanal resmi panitia tiap pagi.
4. **Bidang jasa setrika** adalah pilihan tim (guidebook membebaskan objek selama terkait UMKM).

### Tentang SNBP 2027

Portofolio SNBP diwajibkan untuk prodi seni dan olahraga, jadi repo ini tidak diunggah sebagai berkas portofolio untuk TRPL atau TRO. Nilainya untuk SNBP datang dari prestasi (bila menang, sertifikatnya), dan untuk jangka panjang sebagai bukti kemampuan saat wawancara, magang, atau beasiswa. Konfirmasi aturan prestasi ke guru BK dan laman resmi SNPMB.

### Aturan berlaku sejak 27 Des (Tahap 2)

Bagian ini mengalahkan bagian lain di dokumen ini bila berbeda.

| Hal | Aturan |
|---|---|
| Tarif | Rp4.000/kg, minimal 3 kg, dibulatkan ke atas per 0,1 kg |
| Durasi | ± 3 jam per kg, dibulatkan ke atas per jam, hanya berjalan 07.00-19.00 |
| Order | Diterima 24 jam |
| Ongkir | 0-10 km gratis. Di atas 10 km dikonfirmasi lewat WA sampai pemilik memilih rumus |
| Jarak | Diisi pelanggan sebagai perkiraan (maks 50 km), tanpa API peta, tanpa zona |
| Smart Care | Tiga langkah: bahan, kondisi, berat (`lib/care-rules.ts`) |
| Skema | `0001_init.sql` lalu `0002_wiru_rules.sql` |

Sudah jadi: booking, pelacakan berkode, `/mitra`, Smart Care. Belum: uji di Supabase, Vercel, dan HP asli; data belum divalidasi pemilik.

## 2. Executive Summary dan Alignment Rubrik

Website untuk Wiru Setrika, jasa setrika rumahan di Klaten. Pelanggan melihat tarif, mengisi nota estimasi, lalu mengirim ringkasannya ke WA. Tahap berikutnya menambah booking berkode, pelacakan 4 tahap, dan panel `/mitra`. Ini bukan aplikasi kasir. Jasa yang ditawarkan **setrika saja, tanpa cuci**.

**Status 26 Des:** landing, nota, dan kirim WA sudah jalan. Booking, pelacakan berkode, `/mitra`, dan Smart Care belum.

| Aspek rubrik | Bobot | Fitur | Bukti yang ditunjukkan ke juri |
|---|---|---|---|
| Fungsionalitas | 25% | Kalkulator, booking, WA, tracking, `/mitra` | Demo end-to-end dua perangkat, unit test kalkulator, checklist QA |
| Kreativitas dan inovasi | 25% | Smart Care Helper, estimasi jam selesai sadar jam buka, nota hidup, label status | Video bagian demo, tabel decision matrix di repo |
| Implementasi VibeCoding | 20% | `docs/vibe-coding/` | Prompt log, before-after bugfix, commit history per anggota |
| Kesesuaian tema dan ide | 15% | Masalah nyata dari catatan pemilik dipetakan ke fitur | `docs/riset/wawancara.md`, foto asli berizin |
| UI/UX Design | 15% | Sistem desain "Nota dan Label" | `DESIGN.md`, uji di 360px sampai 1440px, skor Lighthouse |

**Target terukur** (diukur sebelum submit, angka asli dicatat di README):
- Booking selesai dalam 60 detik atau kurang oleh orang yang belum pernah melihat situs (uji 3 orang).
- Lighthouse mobile: Performance minimal 85, Accessibility minimal 95.
- 0 baris data pelanggan terbaca lewat publishable key.

## 3. Problem Statement dan Validasi Pemilik

### Hipotesis (belum fakta, wajib diuji)

| ID | Hipotesis | Fitur jika benar | Jika salah |
|---|---|---|---|
| H1 | Pelanggan bertanya tarif dan "termasuk cuci tidak?" berulang di WA | Tarif, FAQ | Ringkas FAQ |
| H2 | Pelanggan bertanya "sudah selesai belum?" | Pelacakan, estimasi selesai | Pelacakan turun ke P1 |
| H3 | Pelanggan ragu menyetrika bahan tertentu (batik, jas, sutra) | Smart Care setrika | Cukup FAQ |
| H4 | Alamat dan jadwal jemput bolak-balik di chat | Form antar-jemput | Cukup ringkasan WA |

Problem statement final ditulis setelah jawaban pemilik terkumpul, dengan format: "Pelanggan [usaha] kesulitan [kejadian nyata] sehingga [dampak yang disebut pemilik]."

### Catatan dari pemilik (`docs/riset/wawancara.md`)

Catat jawaban asli, tanggal, dan siapa penjawabnya. Bila usaha milik sendiri atau keluarga, tulis terus terang di file itu dan di README. Jangan membuat testimoni atau wawancara pihak luar.

Sudah dijawab: jenis jasa, tarif, wilayah, nomor WA. Masih dibutuhkan:
1. Lama pengerjaan dan minimal kg
2. "Buka 24 jam" berarti terima pakaian kapan saja, atau juga disetrika 24 jam?
3. Ongkir antar-jemput dan jam kurir
4. Pertanyaan pelanggan yang paling sering, dan cara mencatat pesanan sekarang

### Data yang butuh izin tertulis (chat WA cukup)

- [ ] Nama usaha dan logo
- [ ] Alamat dan titik peta
- [ ] Nomor WA yang boleh tampil publik
- [ ] Jam buka dan hari libur
- [ ] Daftar layanan, tarif, berat minimum, durasi
- [ ] Zona dan ongkir antar-jemput
- [ ] Foto tempat kerja, proses, dan hasil (tanpa wajah pelanggan, nota bernama, atau label alamat)
- [ ] Nama atau wajah pemilik di situs, video, dan poster
- [ ] Publikasi di repo GitHub publik dan YouTube
- [ ] Kesediaan mencoba `/mitra` sekali (bahan video dan bukti manfaat)

### Privasi usaha rumahan

Jangan tampilkan alamat rumah lengkap atau nomor pribadi di situs, repo, video, atau poster. Cukup kelurahan atau kecamatan, dan nomor WA yang memang disiapkan untuk publik. **Minggu 27 Des pukul 18.00** semua jawaban di atas sudah terisi.

Selama `verification_status = 'pending'`, situs menampilkan label "Data simulasi / belum divalidasi pemilik".

## 4. Pengguna dan User Flow

| Persona | Kebutuhan | Hambatan |
|---|---|---|
| Pelanggan harian (mahasiswa, keluarga) | Tahu biaya dan jam selesai dengan cepat | HP kelas menengah, kuota terbatas, enggan daftar akun |
| Pelanggan pakaian khusus (batik/lurik, jas, bahan halus) | Tahu pakaiannya aman disetrika | Takut gosong atau mengilap |
| Pemilik / admin outlet | Pesanan masuk rapi, status mudah diubah | Tangan sibuk, tidak mau sistem rumit |

```
PELANGGAN
Landing ──> Kalkulator ──> Isi data + setuju privasi ──> Booking tersimpan
   │            ▲                                              │
   └─> Smart Care Helper (rekomendasi mengisi kalkulator)      ▼
                                        Kode booking + tombol "Kirim ke WhatsApp"
                                                               │
                                                               ▼
                                        /tracking (masukkan kode) ──> timeline

PEMILIK
WA masuk berisi ringkasan ──> login /mitra ──> "Diterima" saat pakaian tiba
──> geser 1 langkah per tahap ──> "Siap" ──> tombol chat pelanggan
```

## 5. Scope dan Prioritas

**Sudah jadi:** landing, tarif, area, kontak, FAQ, nota estimasi, kirim nota lewat WA, halaman `/tracking` penjelasan.

**P0 berikutnya (selesai 29 Des):** booking berkode (`POST /api/bookings`), pelacakan berkode, `/mitra` berlogin.

**P1:** Smart Care setrika, Open Graph, foto asli.

**P2:** saran AI tambahan dengan fallback rule-based, mode demo offline.

**Non-goals:** kasir/POS, pembayaran online, cetak struk, HPP, inventory, akun pelanggan, multi-cabang, notifikasi WA otomatis, pelacakan GPS kurir, CMS untuk edit tarif (edit lewat dashboard Supabase).

## 6. Spesifikasi Fungsional dan Acceptance Criteria

### 6.1 Landing Page
- Given data outlet tersedia, When halaman dibuka di 360px, Then nama usaha, status buka, dan tombol "Isi nota" terlihat tanpa scroll.
- Given layanan `is_active = true`, When bagian layanan tampil, Then layanan dikelompokkan per kategori, urut `sort_order`, dengan satuan yang jelas.
- Given `price` kosong, Then tampil "Tarif belum divalidasi pemilik" dan layanan tidak bisa dipilih di kalkulator.
- Given data belum `verified`, Then banner "Data belum divalidasi pemilik" tampil di atas halaman.
- [ ] Semua tautan navigasi menuju section yang benar, peta (hanya bila `maps_url` ada) membuka tab baru, gambar punya `alt`.

### 6.2 Nota dan Booking
Aturan hitung (satu sumber: `lib/pricing.ts`):
1. `kg`: input 0,5 sampai 50. Ditagih = `Math.ceil(Math.max(berat, min_qty) * 10 - 1e-9) / 10`. Minimal yang belum divalidasi tidak diterapkan.
2. `pcs` / `pasang`: bilangan bulat 1 sampai 50.
3. Total = subtotal + ongkir zona. Bila ongkir belum ada, ditulis "dikonfirmasi lewat WA" dan tidak dihitung.
4. Jam selesai hanya muncul bila `duration_hours` terisi. `counts_closed_hours = false` berarti jam kerja. Di daftar tarif ditampilkan sebagai "± N hari".

Contoh uji (**angka fiktif**, jam buka 07.00-20.00): 6.000/kg minimal 3 kg, 2 kg menjadi 18.000; mulai Sab 26 Des 17.00 dengan 6 jam kerja selesai Min 27 Des 10.00.

- Given nota valid, Then "Kirim nota lewat WA" membuka `wa.me` dengan item, total, metode, dan estimasi.
- Given nota tidak valid, Then tautan WA tidak ditampilkan.
- Booking berkode (belum dibuat): server menghitung ulang, menormalisasi nomor ke `628xx`, honeypot, rate limit, snapshot item. Butuh `duration_hours`.

### 6.3 Smart Care Setrika (belum dibuat)
Dua langkah: **jenis bahan** (katun dan seragam, batik atau lurik, jas, bahan halus) dan **kebutuhan** (santai, butuh cepat). Matriks di `lib/care-rules.ts`:

| Jenis | Rekomendasi | Tips (wajib disetujui pemilik) |
|---|---|---|
| Katun, seragam | `setrika-kiloan` | Panas sedang sampai tinggi, ikuti label |
| Batik, lurik | `setrika-kiloan` dan beri tahu lewat WA | Setrika dari sisi dalam, panas rendah sampai sedang |
| Jas | `setrika-jas` bila aktif, selain itu tanya WA | Pakai kain pelapis |
| Bahan halus | Tanya WA | Cek label, sebagian tidak boleh disetrika |

`setrika-express` hanya ditawarkan bila aktif.

### 6.4 Tracking Publik
- Given kode benar, Then tampil status, waktu tiap tahap, estimasi selesai, ringkasan item, dan metode. Nama, WA, alamat, catatan **tidak pernah** dikirim.
- Given status `dipesan`, Then tampil "Menunggu pakaian kami terima" dan 4 tahap masih kosong. Booking online belum berarti pakaian sudah diterima.
- Given kode salah, Then pesan sama untuk semua kegagalan: "Kode tidak ditemukan. Periksa lagi 8 karakternya."
- Given status `dibatalkan`, Then tampil keterangan batal dan kontak usaha.
- Given status `selesai`, Then 4 tahap tercentang dan tertulis "Sudah diambil".
- [ ] Input menerima huruf kecil, spasi, dan tanda hubung. Tautan `/tracking#KODE` mengisi otomatis (bagian setelah `#` tidak terkirim ke server).

### 6.5 Panel `/mitra`
- Given belum login, When membuka `/mitra`, Then diarahkan ke `/mitra/login`.
- Given login tanpa role `staff`, Then daftar kosong dan update ditolak database.
- Given staf, Then daftar diurutkan terbaru, bisa difilter status, dan punya satu tombol utama "Tandai [tahap berikut]".
- Given salah klik, Then "Kembalikan" mundur satu tahap. Lompat tahap ditolak database.
- [ ] Sesudah `siap` ada tombol "Tandai selesai". Filter bawaan menyembunyikan `selesai` dan `dibatalkan`.
- [ ] Setiap perubahan status atau catatan tercatat di `booking_status_logs`. Nyaman dipakai satu tangan di 360px. Ada tombol chat WA pelanggan.

### 6.6 Konfigurasi Data Asli
- [ ] Nama, tarif, jam, alamat, WA, zona, FAQ hanya berasal dari `outlet_settings` dan `services`. Tidak ada yang ditulis mati di komponen (cek dengan `grep`).
- [ ] Dua proyek Supabase: `dev` memakai `seed.dev.sql` (angka fiktif, nama berawalan "CONTOH"), `prod` memakai `seed.prod.sql` (hanya data yang diketahui, sisanya `null`).
- [ ] Sebelum submit semua baris aktif di `prod` berstatus `verified` dan dicocokkan ulang dengan pemilik.
- Given ganti `brand_name` di database, Then seluruh situs berubah setelah revalidasi (60 detik) tanpa ubah kode.

## 7. Arsitektur Teknis dan Data

**Keputusan stack:** TypeScript (bukan JS), Next.js 16 App Router, Tailwind CSS v4, Supabase, Vercel, Zod, lucide-react, Vitest. Buat proyek dengan `create-next-app` dan **pakai versi TypeScript yang dipasangnya**, jangan dinaikkan manual. Commit `package-lock.json`.

```
.
├── CLAUDE.md  README.md  LICENSE  .env.example  .gitignore
├── docs/
│   ├── PRD.md  DESIGN.md
│   ├── riset/wawancara.md
│   └── vibe-coding/{prompt-log.md, iterasi-dan-bugfix.md, pembagian-tim.md, screenshots/}
├── public/{images/, ATTRIBUTION.md}
├── supabase/{migrations/0001_init.sql, seed.dev.sql, seed.prod.sql}
└── src/
    ├── proxy.ts                    # refresh sesi + lindungi /mitra (pengganti middleware.ts)
    ├── app/
    │   ├── layout.tsx  globals.css  page.tsx
    │   ├── tracking/page.tsx
    │   ├── smart-care/page.tsx
    │   ├── mitra/{page.tsx, actions.ts, login/page.tsx}
    │   └── api/{bookings/route.ts, track/route.ts}
    ├── components/{ui/, landing/, calculator/, smart-care/, tracking/, mitra/}
    └── lib/
        ├── pricing.ts  schedule.ts  format.ts  wa.ts
        ├── (nanti) timeline.ts  care-rules.ts  validation.ts
        └── supabase/{public.ts, server.ts, admin.ts}
```

`lib/supabase/admin.ts` memakai secret key dan diawali `import "server-only"`.

`.env.example`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
RATE_LIMIT_SALT=
```
Supabase sedang mengganti key lama `anon` / `service_role` dengan `publishable` / `secret`. Proyek baru memakai nama baru.

### 7.1 Skema (4 tabel inti + `rate_limits`)

SQL ini sudah diuji di PostgreSQL 16 dengan peran tiruan `anon`, `authenticated`, `service_role` (akses publik ditolak, staf hanya bisa mengubah status, lompat status ditolak). Tetap uji ulang di proyek Supabase asli.

```sql
-- 0001_init.sql : skema inti, trigger, grant, dan RLS
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create type public.service_category as enum ('kiloan','satuan','express');
create type public.verification_status as enum ('pending','verified');
-- 'dipesan' = booking masuk, cucian belum diterima. 4 tahap timeline: diterima s.d. siap.
create type public.order_status as enum
  ('dipesan','diterima','disetrika','dikemas','siap','selesai','dibatalkan');

create table public.outlet_settings (
  id                  smallint primary key default 1 check (id = 1),
  brand_name          text not null,
  tagline             text,
  address             text,
  service_area        text,   -- wilayah antar-jemput bila ongkir belum per zona
  maps_url            text check (maps_url is null or maps_url like 'https://%'),
  whatsapp_number     text check (whatsapp_number is null or whatsapp_number ~ '^62[0-9]{8,13}$'),
  -- [{"day":0..6 (0=Minggu),"open":"07:00","close":"20:00"}]
  -- Hari yang tidak tertulis = tutup. Libur mingguan = hapus harinya.
  -- Buka 24 jam = "open":"00:00","close":"24:00".
  opening_hours       jsonb not null default '[]' check (jsonb_typeof(opening_hours) = 'array'),
  -- [{"id":"zona-a","name":"...","fee":5000,"note":"..."}]
  delivery_zones      jsonb not null default '[]' check (jsonb_typeof(delivery_zones) = 'array'),
  -- [{"q":"...","a":"..."}]
  faqs                jsonb not null default '[]' check (jsonb_typeof(faqs) = 'array'),
  -- false = duration_hours hanya berjalan saat jam buka; true = jam kalender
  counts_closed_hours boolean not null default false,
  verification_status public.verification_status not null default 'pending',
  updated_at          timestamptz not null default now()
);

create table public.services (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name                text not null,
  category            public.service_category not null,
  unit                text not null check (unit in ('kg','pcs','pasang')),
  price               integer check (price is null or price >= 0),   -- rupiah; null = belum divalidasi
  min_qty             numeric(5,1) not null default 1 check (min_qty > 0),
  duration_hours      integer check (duration_hours is null or duration_hours between 1 and 336),
  care_note           text,
  is_active           boolean not null default true,
  sort_order          smallint not null default 0,
  verification_status public.verification_status not null default 'pending',
  check (verification_status = 'pending' or (price is not null and duration_hours is not null))
);
create index services_active_idx on public.services (category, sort_order) where is_active;

create function public.generate_booking_code() returns text
language plpgsql volatile set search_path = '' as $$
declare
  alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';  -- 31 karakter, tanpa 0 O 1 I L
  result text := '';
  b int;
begin
  while length(result) < 8 loop
    b := get_byte(extensions.gen_random_bytes(1), 0);
    if b < 248 then  -- 248 = 31 * 8, buang sisa agar tidak bias
      result := result || substr(alphabet, (b % 31) + 1, 1);
    end if;
  end loop;
  return result;
end $$;

create table public.bookings (
  id              uuid primary key default gen_random_uuid(),
  booking_code    text not null unique default public.generate_booking_code()
                  check (booking_code ~ '^[A-HJKMNP-Z2-9]{8}$'),
  customer_name   text not null check (char_length(btrim(customer_name)) between 2 and 60),
  customer_wa     text not null check (customer_wa ~ '^628[0-9]{7,12}$'),
  delivery_method text not null check (delivery_method in ('antar_sendiri','antar_jemput')),
  zone_id         text,
  pickup_address  text check (char_length(pickup_address) <= 200),
  zone_name       text,                                 -- snapshot
  delivery_fee    integer not null default 0 check (delivery_fee >= 0),  -- snapshot
  -- snapshot saat booking: [{serviceId, slug, name, unit, qty, unitPrice, subtotal}]
  items           jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 20),
  estimated_total integer not null check (estimated_total >= 0),
  estimated_done  timestamptz not null,
  pickup_at       timestamptz,
  notes           text check (char_length(notes) <= 300),
  status          public.order_status not null default 'dipesan',
  status_note     text check (char_length(status_note) <= 140),
  consent_at      timestamptz not null,                 -- diisi server saat persetujuan dicentang
  completed_at    timestamptz,                          -- diisi trigger saat selesai / dibatalkan
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  -- coalesce wajib: CHECK yang bernilai NULL dianggap lolos
  check (delivery_method = 'antar_sendiri' or (
    char_length(btrim(coalesce(zone_id, ''))) > 0
    and char_length(btrim(coalesce(zone_name, ''))) > 0
    and char_length(btrim(coalesce(pickup_address, ''))) >= 5
    and pickup_at is not null))
);
create index bookings_status_created_idx on public.bookings (status, created_at desc);

create table public.booking_status_logs (
  id         bigint generated always as identity primary key,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  status     public.order_status not null,
  note       text,
  changed_by uuid,
  changed_at timestamptz not null default now()
);
create index booking_status_logs_booking_idx on public.booking_status_logs (booking_id, changed_at);

create table public.rate_limits (
  key          text not null,
  window_start timestamptz not null,
  hits         integer not null default 1,
  primary key (key, window_start)
);

create function public.hit_rate_limit(p_key text, p_limit int, p_window_seconds int)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  w timestamptz;
  n int;
begin
  if p_window_seconds is null or p_window_seconds <= 0 or p_limit is null or p_limit < 0 then
    raise exception 'parameter rate limit tidak valid';
  end if;
  w := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  insert into public.rate_limits as r (key, window_start) values (p_key, w)
  on conflict (key, window_start) do update set hits = r.hits + 1
  returning hits into n;
  return n <= p_limit;  -- true = masih boleh
end $$;

create function public.prune_rate_limits() returns void
language sql security definer set search_path = '' as $$
  delete from public.rate_limits where window_start < now() - interval '1 hour'
$$;

-- Retensi data pribadi: hapus booking 30 hari setelah selesai atau batal (log ikut terhapus).
create function public.purge_old_bookings() returns integer
language sql security definer set search_path = '' as $$
  with d as (delete from public.bookings where completed_at < now() - interval '30 days' returning 1)
  select count(*)::int from d
$$;

-- Status hanya boleh maju 1 langkah, mundur 1 langkah (koreksi salah klik), atau dibatalkan lebih awal.
create function public.guard_status() returns trigger language plpgsql set search_path = '' as $$
declare
  flow constant text[] := array['dipesan','diterima','disetrika','dikemas','siap','selesai'];
begin
  new.updated_at := now();
  if new.status is distinct from old.status then
    if new.status = 'dibatalkan' and old.status in ('dipesan','diterima') then
      null;  -- diizinkan
    elsif old.status = 'dibatalkan'
       or new.status = 'dibatalkan'
       or abs(array_position(flow, new.status::text) - array_position(flow, old.status::text)) <> 1 then
      raise exception 'transisi status tidak valid: % -> %', old.status, new.status;
    end if;
    -- catatan lama tidak boleh ikut ke tahap berikutnya
    if new.status_note is not distinct from old.status_note then new.status_note := null; end if;
    new.completed_at := case when new.status in ('selesai','dibatalkan') then now() end;
  end if;
  return new;
end $$;
create trigger bookings_guard_status before update on public.bookings
  for each row execute function public.guard_status();

create function public.log_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT'
     or new.status is distinct from old.status
     or new.status_note is distinct from old.status_note then
    insert into public.booking_status_logs (booking_id, status, note, changed_by)
    values (new.id, new.status, new.status_note, auth.uid());
  end if;
  return new;
end $$;
create trigger bookings_log_status after insert or update on public.bookings
  for each row execute function public.log_status();

create function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
create trigger outlet_settings_touch before update on public.outlet_settings
  for each row execute function public.touch_updated_at();

-- Staf = user dengan app_metadata.role = 'staff' (tidak bisa diubah oleh user sendiri).
create function public.is_staff() returns boolean language sql stable set search_path = '' as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'staff', false)
$$;

alter table public.outlet_settings     enable row level security;
alter table public.services            enable row level security;
alter table public.bookings            enable row level security;
alter table public.booking_status_logs enable row level security;
alter table public.rate_limits         enable row level security;

revoke all on public.outlet_settings, public.services, public.bookings,
  public.booking_status_logs, public.rate_limits from anon, authenticated;
grant select on public.outlet_settings, public.services to anon, authenticated;
grant select on public.bookings, public.booking_status_logs to authenticated;
grant update (status, status_note) on public.bookings to authenticated;
grant all on public.outlet_settings, public.services, public.bookings,
  public.booking_status_logs, public.rate_limits to service_role;
grant usage on all sequences in schema public to service_role;

revoke execute on function public.hit_rate_limit(text,int,int) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text,int,int) to service_role;
revoke execute on function public.prune_rate_limits(), public.purge_old_bookings() from public, anon, authenticated;
grant execute on function public.prune_rate_limits(), public.purge_old_bookings() to service_role;

create policy outlet_read   on public.outlet_settings for select to anon, authenticated using (true);
create policy services_read on public.services for select to anon, authenticated using (is_active);
create policy bookings_staff_read   on public.bookings for select to authenticated using (public.is_staff());
create policy bookings_staff_update on public.bookings for update to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy logs_staff_read on public.booking_status_logs for select to authenticated using (public.is_staff());
```

### 7.2 Kontrak API

**Keputusan desain:** publik tidak diberi `INSERT` langsung ke `bookings`. Insert lewat `POST /api/bookings`, karena kalau browser boleh insert langsung, siapa pun bisa memalsukan total atau status dan melewati rate limit. Ini lebih ketat daripada rencana awal dan tetap memenuhi tujuannya.

`POST /api/bookings`
```json
{ "name": "Nama Uji", "whatsapp": "08xxxxxxxxxx", "method": "antar_jemput",
  "zoneId": "zona-a", "address": "Alamat uji", "pickupAt": "2026-12-28T09:00:00+07:00",
  "items": [{ "serviceId": "uuid", "qty": 3 }], "notes": "", "consent": true, "website": "" }
```
`website` adalah honeypot (harus kosong). Urutan server:
1. Tolak bila `Content-Type` bukan `application/json` atau `Origin` bukan domain sendiri (415 / 403).
2. Validasi Zod, honeypot, `hit_rate_limit`.
3. Setiap layanan harus `is_active`, `price` dan `duration_hours` tidak `null`.
4. `pickupAt` wajib hanya untuk `antar_jemput` dan tidak boleh di masa lalu. Untuk `antar_sendiri` diabaikan.
5. Hitung, lalu insert beserta snapshot `items`, `zone_name`, `delivery_fee`, `consent_at`.
6. Bila error `23505` pada `booking_code`, ulangi insert, maksimal 3 kali.

| Status | Body |
|---|---|
| 201 | `{ "bookingCode", "estimatedTotal", "estimatedDone" }` |
| 400 | `{ "error": "validasi", "fields": {} }` |
| 429 | `{ "error": "terlalu_sering" }` |
| 503 | `{ "error": "gagal_simpan" }` |

`POST /api/track` dengan `{ "code": "XXXXXXXX" }` (60 permintaan per 10 menit per IP, longgar karena Wi-Fi Expo berbagi IP)
```json
{ "status": "disetrika", "estimatedDone": "ISO-8601", "method": "antar_sendiri",
  "items": [{ "name": "Nama layanan", "qty": 3, "unit": "kg" }],
  "timeline": [{ "status": "diterima", "at": "ISO-8601" }] }
```
Kode salah: 404 `{ "error": "tidak_ditemukan" }`. Route hanya `select` kolom yang dikembalikan.

Kunci rate limit = `sha256(RATE_LIMIT_SALT + ip)`, IP mentah tidak disimpan. `ip` = elemen pertama `x-forwarded-for`, fallback `local` hanya di development. Di produksi, `RATE_LIMIT_SALT` kosong harus membuat request gagal. Panggil `prune_rate_limits()` sesekali dari route.

**Timeline publik** (`lib/timeline.ts`): baca log urut waktu dan catat waktu sebuah tahap hanya saat status **maju** ke tahap itu. Tampilkan tahap yang posisinya tidak melewati status sekarang. Dengan begitu mundur (koreksi salah klik) dan ubah catatan tidak menggeser waktu atau menggandakan tahap. Uji: `diterima 09.00, disetrika 09.05, diterima 09.06, disetrika 10.00` menghasilkan diterima 09.00 dan disetrika 10.00.

### 7.3 Matriks RLS

| Tabel | anon | authenticated non-staf | staf | server (secret) |
|---|---|---|---|---|
| `outlet_settings` | SELECT | SELECT | SELECT | penuh |
| `services` | SELECT aktif | SELECT aktif | SELECT aktif | penuh |
| `bookings` | tidak ada | 0 baris | SELECT, UPDATE `status`, `status_note` | penuh |
| `booking_status_logs` | tidak ada | 0 baris | SELECT | penuh |
| `rate_limits` | tidak ada | tidak ada | tidak ada | penuh |

Setup staf: matikan "Allow new users to sign up", buat user di dashboard, lalu jalankan di SQL Editor dan login ulang:
```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"staff"}'::jsonb
where email = 'EMAIL_STAF';
```

### 7.4 Checklist keamanan, privasi, lisensi
- [ ] `.env*` di `.gitignore` (kecuali `.env.example`), GitHub secret scanning aktif
- [ ] `git log -p | grep -E "sb_secret_|service_role"` tidak menemukan nilai key
- [ ] Bila key pernah ter-commit: **rotate dulu**, baru bersihkan riwayat
- [ ] Data uji, screenshot, dan video hanya memakai nama dan nomor fiktif
- [ ] Teks persetujuan di form menjelaskan data dipakai untuk apa dan kapan dihapus (30 hari setelah selesai atau batal, admin menjalankan `select purge_old_bookings();` di SQL Editor)
- [ ] Password akun demo `/mitra` tidak ditulis di repo, video, atau poster
- [ ] Setiap aset tercatat di `public/ATTRIBUTION.md`
- [ ] Vercel Hobby hanya untuk penggunaan non-komersial. Cukup untuk lomba dan demo, tetapi bila mitra memakainya untuk usaha, pindah ke paket Pro atau hosting yang mengizinkan komersial

## 8. Kolaborasi Tim Paralel

### 8.1 Pembagian tugas

Modul: **A** fondasi (scaffold, DB, RLS, deploy), **B** landing, **C** kalkulator + booking, **D** tracking + `/mitra`, **E** Smart Care, **F** riset, aset, video, poster, dokumen, QA.

| Tim | Lead (Tegar) | Anggota 2 | Anggota 3 | Anggota 4 |
|---|---|---|---|---|
| 2 orang | A, C, D | B, E, F | - | - |
| 3 orang | A, C | B, E | D, F | - |
| 4 orang | A, C, review PR | B | D, E | F, QA |

Semua anggota menulis prompt log modulnya sendiri.

**Fondasi sudah tersedia** di repo, jadi modul bisa langsung dikerjakan paralel.

### 8.2 Git workflow
- `main`: selalu bisa di-deploy. `dev`: integrasi. Fitur: `feat/landing`, `feat/booking`, `feat/tracking-mitra`, `feat/smart-care`, `docs/laporan`
- Commit: `feat(booking): hitung berat minimum`, awalan `feat`, `fix`, `docs`, `style`, `test`, `chore`
- PR ke `dev`, maksimal sekitar 300 baris, di-review 1 orang dalam 1 jam. `dev` ke `main` tiap malam setelah smoke test
- Satu folder komponen satu pemilik. Hanya Lead yang mengubah `types.ts`, `globals.css`, `package.json`, dan migrasi (minta lewat chat)
- Sebelum mulai kerja: `git pull --rebase origin dev`. Jangan force push ke `main` atau `dev`

### 8.3 Definition of Done

| Modul | Selesai bila |
|---|---|
| Fondasi | Migrasi jalan di dev dan prod, uji akses 7.3 lulus, URL Vercel hidup |
| Landing | AC 6.1 lulus, tidak ada data ditulis mati |
| Booking | AC 6.2 lulus, unit test hijau, WA terbuka di HP asli |
| Smart Care | 8 kombinasi teruji |
| Tracking dan mitra | AC 6.4 dan 6.5 lulus, respons diperiksa di tab Network |
| Dokumen | Prompt log terisi, README lengkap |

**QA semua modul:** `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build` lulus. Cek 360, 768, 1280, 1440px. Chrome Android asli, satu iPhone atau Safari bila ada, desktop Chrome dan Firefox. Navigasi keyboard. Keadaan loading, kosong, error. Tidak ada error di console.

## 9. Roadmap (WIB)

| Hari | Target | Jam kunci |
|---|---|---|
| Sab 26 | Tanya pemilik, repo, scaffold, DB dev, deploy kosong, kerangka landing | siang: jawaban pemilik, 13.00 anggota mulai, 21.00 merge |
| Min 27 | Data terisi, landing selesai, `lib/pricing` + test | **18.00 data pemilik lengkap** |
| Sen 28 | Booking + WA, tracking, `/mitra`, data asli masuk prod | 21.00 alur end-to-end pertama |
| Sel 29 | P0 selesai, Smart Care, pemilik cek data dan coba `/mitra` | 20.00 P0 beku |
| Rab 30 | Bugfix, QA, Lighthouse, README, rekam video, draf poster | **21.00 code freeze** |
| Kam 31 | Edit dan unggah video, final QR dan poster, surat pernyataan, submit | 12.00 video online, 15.00 poster final, **18.00-20.00 submit**, batas 23.00 |

Setelah submit: beri tag `v1.0-submission`. Guidebook menyatakan versi saat batas akhir adalah versi final, jadi jangan ubah `main` dan deployment produksi sesudahnya.

**Persiapan Expo (1-7 Jan):**
- [ ] Buka situs dan lacak kode demo **setiap hari**. Supabase paket gratis mem-pause proyek yang sepi selama 7 hari
- [ ] 6 Jan: cek login `/mitra`, siapkan 3 booking fiktif di status berbeda
- [ ] Bawa hotspot sendiri, charger, video demo tersimpan offline, screenshot alur, poster cetak
- [ ] Latihan presentasi 3 menit dan jawaban: apa bagian AI, apa keputusan tim, bagaimana data pelanggan dilindungi
- [ ] Kamis 7 Jan: hadir di Auditorium Prof. DR. K.H. Abdulkahar Muzakir, UII

## 10. Dokumentasi Vibe Coding dan Portofolio

Format `prompt-log.md`, ditulis saat kejadian, bukan dikarang di akhir:

```
### #007 | 28 Des 14.10 | Nama | booking
Alat: [nama dan versi AI]
Tujuan:
Prompt inti:
Hasil AI:
Yang salah atau kurang:
Keputusan tim dan alasannya:
Verifikasi: (test, screenshot, uji HP)
Commit: abc1234
```

- Entri #001: PRD, DESIGN, CLAUDE disusun dengan bantuan Claude dari brief Lead. Tulis juga apa yang tim ubah.
- `iterasi-dan-bugfix.md`: minimal 5 kasus **nyata** dengan gejala, penyebab, before, after, cara membuktikan.
- `pembagian-tim.md`: kontribusi per orang, dicocokkan dengan commit.
- `screenshots/`: tanpa key dan tanpa data pribadi.
- Surat pernyataan memuat penggunaan AI, isinya harus selaras dengan log ini.

**Isi README:** masalah nyata (catatan dari pemilik), demo URL dan video, screenshot, fitur, diagram arsitektur, model keamanan (matriks RLS), tabel decision matrix, cara menjalankan, hasil uji terukur, penggunaan AI, tim dan kontribusi, lisensi aset.

**Nilai portofolio pribadi:** tulis bagian yang kamu kerjakan sendiri. Unggulkan applied logic (matriks keputusan teruji), keamanan (RLS dan pengujiannya), rekayasa (satu sumber hitung, state machine status), dan data (waktu booking, umpan balik pemilik). Jangan menyebut matriks ini machine learning.

## 11. Risiko dan Mitigasi

| Risiko | Mitigasi |
|---|---|
| Data pemilik belum lengkap | Batas 27 Des 18.00, sisanya tetap `null` dan berlabel belum divalidasi |
| Data berubah atau salah | Pemilik cek ulang 29 Des, kolom verifikasi, foto daftar harga sebagai bukti internal |
| API AI kena limit | AI hanya P2, hasil utama selalu dari rule |
| Internet auditorium tidak stabil | Hotspot, video offline, screenshot |
| Supabase ter-pause sebelum Expo | Akses harian 1-6 Jan, cek dashboard |
| Konflik merge | Pemilik per folder, PR kecil, merge tiap malam |
| Secret bocor | `.gitignore`, secret scanning, rotate segera |
| Spam booking saat situs publik | Honeypot, rate limit, status `dibatalkan` |
| Link atau QR gagal | Uji incognito dan 2 HP berbeda, QR langsung ke URL tanpa pemendek |
| Lingkup melebar | Non-goals di bagian 5, fitur baru ditolak setelah 29 Des 20.00 |

## 12. Checklist Submission

**Poster (PDF A3, 297 x 420 mm, maks 10 MB)**
- [ ] Cocokkan ejaan semua tautan `bit.ly` dengan kanal resmi panitia (huruf `I` dan `l` mirip)
- [ ] Logo UII (bit.ly/LogoUII-VibeIT) dan logo sekolah di kiri atas
- [ ] Foto dan nama tiap anggota
- [ ] Nama tim, nama sekolah, nama anggota di kiri bawah
- [ ] 2 QR di kanan bawah: GitHub dan YouTube, diberi label, minimal 3 x 3 cm

**Video YouTube (3-5 menit, Public atau Unlisted, target 4.15)**

| Waktu | Isi |
|---|---|
| 0.00-0.25 | Nama tim, anggota, SMKN 2 Klaten, logo sekolah, logo UII |
| 0.25-1.00 | Usaha rumahan, hubungan dengan tim, dan masalah nyata (seizin pemilik) |
| 1.00-1.30 | Product overview |
| 1.30-3.20 | Demo penuh: tarif, nota, booking, WA, `/mitra`, pelacakan berubah |
| 3.20-3.50 | Proses vibe coding: satu contoh before-after dan cara verifikasi |
| 3.50-4.15 | Keamanan data, dampak bagi pemilik, penutup |

- [ ] Musik dan aset video berlisensi jelas, tidak ada data pribadi atau password terlihat

**Repo dan berkas**
- [ ] Repo GitHub **publik**, README rapi, URL sama persis dengan QR
- [ ] Surat pernyataan dari bit.ly/TemplatePernyataanVibeIT (keaslian, penggunaan AI, anti-plagiarisme, kesediaan hadir)
- [ ] Unggah lewat bit.ly/PengumpulanKarya_VibeIT, satu formulir per tim
- [ ] Semua link dibuka di incognito tanpa minta izin, semuanya proyek yang sama
- [ ] Simpan bukti submit
