-- HANYA untuk proyek Supabase dev. Angka FIKTIF. Jangan dijalankan di prod.
insert into public.outlet_settings
  (id, brand_name, tagline, whatsapp_number, service_area, opening_hours, work_start, work_end, free_radius_km, delivery_rate_per_km, delivery_rate_per_kg)
values (1, 'CONTOH Setrika', 'CONTOH tagline', '6280000000000', 'CONTOH area',
  (select jsonb_agg(jsonb_build_object('day', d, 'open', '00:00', 'close', '24:00') order by d) from generate_series(0, 6) as d),
  '07:00', '19:00', 5, 2000, false)
on conflict (id) do nothing;

insert into public.services (slug, name, category, unit, price, min_qty, duration_mode, duration_hours_per_kg, duration_hours, sort_order) values
  ('setrika-kiloan',  'CONTOH Setrika Kiloan',  'kiloan',  'kg',   6000, 2, 'per_kg', 2,    null, 1),
  ('setrika-express', 'CONTOH Setrika Express', 'express', 'kg',   9000, 2, 'per_kg', 1,    null, 2),
  ('setrika-jas',     'CONTOH Setrika Jas',     'satuan',  'pcs', 15000, 1, 'fixed',  null, 12,   3)
on conflict (slug) do nothing;
