-- HANYA untuk proyek Supabase dev. Semua angka FIKTIF untuk menguji fitur. Jangan jalankan di prod.
insert into public.outlet_settings (id, brand_name, tagline, opening_hours, delivery_zones)
values (1, 'CONTOH Setrika', 'CONTOH tagline',
  (select jsonb_agg(jsonb_build_object('day', d, 'open', '07:00', 'close', '20:00') order by d)
     from generate_series(0, 6) as d),
  '[{"id":"zona-a","name":"CONTOH Zona A","fee":5000}]')
on conflict (id) do nothing;

insert into public.services (slug, name, category, unit, price, min_qty, duration_hours, sort_order) values
  ('setrika-kiloan',  'CONTOH Setrika Kiloan',  'kiloan',  'kg',   6000, 3, 26, 1),
  ('setrika-express', 'CONTOH Setrika Express', 'express', 'kg',   9000, 3,  6, 2),
  ('setrika-jas',     'CONTOH Setrika Jas',     'satuan',  'pcs', 15000, 1, 39, 3)
on conflict (slug) do nothing;
