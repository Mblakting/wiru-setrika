-- Data dari pemilik (26 Des 2026). Jalankan setelah 0001 dan 0002. Aman dijalankan ulang.
-- Ongkir di atas 10 km: Rp1.000 per km lebih (keputusan Lead 27 Des, pemilik belum konfirmasi).
insert into public.outlet_settings
  (id, brand_name, tagline, address, service_area, whatsapp_number, opening_hours, faqs,
   work_start, work_end, free_radius_km, delivery_rate_per_km, delivery_rate_per_kg, verification_status)
values (
  1, 'Wiru Setrika', 'Tahu biaya setrika sebelum antar', 'Kecamatan Ngawen, Klaten', 'Seluruh Kabupaten Klaten', '6281553690671',
  (select jsonb_agg(jsonb_build_object('day', d, 'open', '00:00', 'close', '24:00') order by d) from generate_series(0, 6) as d),
  jsonb_build_array(
    jsonb_build_object('q', 'Apakah termasuk cuci?', 'a', 'Tidak. Layanan ini setrika saja.'),
    jsonb_build_object('q', 'Kapan disetrika?', 'a', 'Order diterima 24 jam, disetrika pukul 07.00 sampai 19.00. Order di luar jam itu mulai dikerjakan pukul 07.00 berikutnya.'),
    jsonb_build_object('q', 'Apakah antar-jemput gratis?', 'a', 'Gratis sampai 10 km dari Kecamatan Ngawen. Lebih jauh, tambah Rp1.000 per km.')
  ),
  '07:00', '19:00', 10, 1000, false, 'pending')
on conflict (id) do update set
  brand_name = excluded.brand_name, tagline = excluded.tagline, address = excluded.address, service_area = excluded.service_area,
  whatsapp_number = excluded.whatsapp_number, opening_hours = excluded.opening_hours, faqs = excluded.faqs,
  work_start = excluded.work_start, work_end = excluded.work_end,
  free_radius_km = excluded.free_radius_km, delivery_rate_per_km = excluded.delivery_rate_per_km, delivery_rate_per_kg = excluded.delivery_rate_per_kg;

insert into public.services (slug, name, category, unit, price, min_qty, duration_mode, duration_hours_per_kg, sort_order)
values ('setrika-kiloan', 'Setrika Kiloan', 'kiloan', 'kg', 4000, 3, 'per_kg', 3, 1)
on conflict (slug) do update set
  price = excluded.price, min_qty = excluded.min_qty,
  duration_mode = excluded.duration_mode, duration_hours_per_kg = excluded.duration_hours_per_kg;
