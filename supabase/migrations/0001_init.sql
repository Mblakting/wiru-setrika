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
