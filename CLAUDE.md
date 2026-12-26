# Aturan proyek: Wiru Setrika (VibeIT 2026)
Jasa **setrika saja**, tanpa cuci. Jangan menulis tahap atau layanan cuci.

Sumber kebenaran: `docs/PRD.md` (fitur, data, keamanan) dan `docs/DESIGN.md` (visual). Baca bagian terkait sebelum mengubah kode.

## Stack dan struktur
- Next.js 16 App Router, TypeScript strict, Tailwind v4, Supabase, Zod, lucide-react, Vitest. Pakai `proxy.ts`, bukan `middleware.ts`.
- Server Component secara default, `"use client"` hanya bila perlu. Tanpa dependensi baru tanpa persetujuan Lead.
- Hitungan harga dan jadwal hanya di `src/lib/pricing.ts` dan `schedule.ts`. Aturan Smart Care hanya di `care-rules.ts`.
- Penamaan: komponen `PascalCase.tsx`, file lib `kebab-case.ts`, variabel `camelCase`, kolom DB `snake_case`. Teks UI bahasa Indonesia.
- `types.ts`, `globals.css`, `package.json`, migrasi: diubah hanya oleh Lead atau atas instruksi eksplisit Lead.
- Slug layanan baku: `setrika-kiloan`, `setrika-express`, `setrika-jas`. Tahap: diterima, disetrika, dikemas, siap.

## Keamanan
- Secret key hanya di `lib/supabase/admin.ts` (`server-only`), tidak pernah `NEXT_PUBLIC_`, tidak pernah di-commit.
- RLS tidak boleh dimatikan. Publik tidak boleh SELECT/INSERT `bookings` langsung. Tracking hanya mengembalikan status, waktu, item, metode.
- Env: `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dan `SUPABASE_SECRET_KEY`. Dilarang memakai nama `ANON_KEY` / `SERVICE_ROLE_KEY`.
- `/mitra` memakai sesi user, bukan secret key. `proxy.ts` mengecualikan `/mitra/login`. Setiap halaman dan Server Action `/mitra` cek ulang `getUser()` + `app_metadata.role === 'staff'`.
- Tanpa `dangerouslySetInnerHTML`. Link eksternal `rel="noopener noreferrer"`. `maps_url` dirender hanya bila `https://`. Data uji selalu fiktif.

## Larangan
- Jangan mengarang tarif, alamat, nomor, testimoni, statistik. Yang belum ada = `null` + "belum divalidasi pemilik".
- Tanpa AI-slop: gradien warna, glow, glassmorphism, blob, emoji di UI, label kapital berjarak, copy hiperbola.
- Jangan menyalin kode atau aset tanpa lisensi jelas. Catat aset di `public/ATTRIBUTION.md`.

## Sebelum selesai
- Setiap komponen punya state default, hover, focus-visible, loading, empty, error bila relevan. Cek 360px dan 1280px.
- Jalankan `npm run lint && npx tsc --noEmit && npm test && npm run build`. Laporkan apa adanya bila gagal atau tidak dijalankan.
- Tambahkan entri ke `docs/vibe-coding/prompt-log.md` (format di PRD bagian 10): prompt, hasil, koreksi, verifikasi, commit. Jangan mengarang hasil tes, verifikasi, atau wawancara.
