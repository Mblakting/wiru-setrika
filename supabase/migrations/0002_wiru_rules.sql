-- 0002: durasi per kg, jam kerja setrika, dan ongkir berbasis jarak.
-- Enum status, snapshot booking, trigger updated_at, validasi rate limit, dan prune sudah ada di 0001.

alter table public.outlet_settings
  add column work_start           text not null default '07:00' check (work_start ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  add column work_end             text not null default '19:00' check (work_end ~ '^(([01][0-9]|2[0-3]):[0-5][0-9]|24:00)$'),
  add column free_radius_km       numeric(4,1) not null default 10 check (free_radius_km >= 0),
  add column delivery_rate_per_km integer check (delivery_rate_per_km >= 0),
  -- true = tarif x km lebih x kg; false = tarif x km lebih; null = belum diputuskan pemilik
  add column delivery_rate_per_kg boolean,
  add constraint outlet_work_order check (work_start < work_end);

alter table public.services
  add column duration_mode         text not null default 'fixed' check (duration_mode in ('fixed','per_kg')),
  add column duration_hours_per_kg numeric(5,2) check (duration_hours_per_kg > 0),
  drop constraint services_check,
  add constraint services_check check (
    verification_status = 'pending' or (price is not null and (
      (duration_mode = 'fixed'  and duration_hours is not null) or
      (duration_mode = 'per_kg' and unit = 'kg' and duration_hours_per_kg is not null))));

alter table public.bookings
  add column estimated_distance_km numeric(4,1) check (estimated_distance_km between 0 and 50),
  add column distance_note         text check (char_length(distance_note) <= 120),
  alter column delivery_fee drop not null,   -- null = ongkir belum dikonfirmasi
  alter column delivery_fee drop default,
  drop constraint bookings_check,
  -- coalesce wajib: CHECK yang bernilai NULL dianggap lolos
  add constraint bookings_check check (
    delivery_method = 'antar_sendiri' or (
      char_length(btrim(coalesce(pickup_address, ''))) >= 5
      and pickup_at is not null
      and estimated_distance_km is not null));
