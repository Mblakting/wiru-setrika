-- Data usaha hasil wawancara 18 Desember 2026; tim melaporkan status produksi verified pada 29 Desember 2026.
-- Jalankan setelah 0001 dan 0002. Aman dijalankan ulang.
insert into public.outlet_settings
  (id, brand_name, tagline, address, service_area, maps_url, whatsapp_number, opening_hours, faqs,
   work_start, work_end, free_radius_km, delivery_rate_per_km, delivery_rate_per_kg, verification_status)
values (
  1, 'Wiru Setrika', 'Tahu biaya setrika sebelum antar', 'Desa Senden, Kecamatan Ngawen, Klaten', 'Seluruh Kabupaten Klaten', 'https://maps.app.goo.gl/YB934uCqvpeH8Uwm7', '6281553690671',
  (select jsonb_agg(jsonb_build_object('day', d, 'open', '00:00', 'close', '24:00') order by d) from generate_series(0, 6) as d),
  jsonb_build_array(
    jsonb_build_object('q', 'Apakah termasuk cuci?', 'a', 'Tidak. Layanan ini setrika saja.'),
    jsonb_build_object('q', 'Kapan disetrika?', 'a', 'Pesanan diterima 24 jam. Proses setrika berlangsung pukul 07.00 sampai 19.00; pesanan di luar jam itu mulai dikerjakan pukul 07.00 berikutnya.'),
    jsonb_build_object('q', 'Dari mana jarak antar-jemput dihitung?', 'a', 'Jarak dihitung dari Desa Senden, Kecamatan Ngawen, Klaten. Gratis sampai 10 km; lebih dari 10 km dikenakan tambahan Rp1.000 per km lebih, tidak dikali berat.')
  ),
  '07:00', '19:00', 10, 1000, false, 'verified')
on conflict (id) do update set
  brand_name = excluded.brand_name, tagline = excluded.tagline, address = excluded.address,
  service_area = excluded.service_area, maps_url = excluded.maps_url,
  whatsapp_number = excluded.whatsapp_number, opening_hours = excluded.opening_hours, faqs = excluded.faqs,
  work_start = excluded.work_start, work_end = excluded.work_end,
  free_radius_km = excluded.free_radius_km, delivery_rate_per_km = excluded.delivery_rate_per_km,
  delivery_rate_per_kg = excluded.delivery_rate_per_kg, verification_status = excluded.verification_status;

insert into public.services
  (slug, name, category, unit, price, min_qty, duration_mode, duration_hours_per_kg, sort_order, verification_status)
values ('setrika-kiloan', 'Setrika Kiloan', 'kiloan', 'kg', 4000, 3.0, 'per_kg', 3.00, 1, 'verified')
on conflict (slug) do update set
  price = excluded.price, min_qty = excluded.min_qty,
  duration_mode = excluded.duration_mode, duration_hours_per_kg = excluded.duration_hours_per_kg,
  verification_status = excluded.verification_status;
