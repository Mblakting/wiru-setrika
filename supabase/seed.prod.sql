-- Data dari pemilik, 26 Des 2026. null = belum diketahui, jangan ditebak.
insert into public.outlet_settings
  (id, brand_name, tagline, address, service_area, whatsapp_number, opening_hours, faqs, verification_status)
values (
  1,
  'Wiru Setrika',
  'Tahu biaya setrika sebelum antar',
  'Kecamatan Ngawen, Klaten',
  'Seluruh Kabupaten Klaten',
  '6281553690671',
  (select jsonb_agg(jsonb_build_object('day', d, 'open', '00:00', 'close', '24:00') order by d)
     from generate_series(0, 6) as d),
  jsonb_build_array(
    jsonb_build_object('q', 'Apakah termasuk cuci?', 'a', 'Tidak. Layanan ini setrika saja.'),
    jsonb_build_object('q', 'Daerah mana yang bisa antar-jemput?', 'a', 'Seluruh Klaten. Ongkirnya dikonfirmasi lewat WA.')
  ),
  'pending'
) on conflict (id) do nothing;

-- duration_hours belum diketahui: situs menulis "jam selesai dikonfirmasi lewat WA".
insert into public.services (slug, name, category, unit, price, duration_hours, sort_order)
values ('setrika-kiloan', 'Setrika Kiloan', 'kiloan', 'kg', 4000, null, 1)
on conflict (slug) do nothing;
