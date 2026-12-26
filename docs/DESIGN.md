# DESIGN: "Nota dan Label" untuk Wiru Setrika

## 1. Arah Visual

- **Produk:** situs jasa setrika rumahan di Klaten agar pelanggan tahu biaya dan bisa mengirim pesanan tanpa tanya berulang.
- **Karakter:** rapi, terus terang, hangat.
- **Dunia:** nota, label pakaian, meja setrika, wiru (lipatan rapi pada jarik), lurik Klaten.
- **Momen:** (1) nota estimasi yang terisi, (2) label yang menggantung menunjukkan tahap.
- **Signature:** garis lurik tipis di tepi atas setiap nota. Hanya di sana.

**Manifesto:**
1. Kekayaan visual hanya di dua momen. Navigasi, tombol, dan latar tenang.
2. Foto asli usaha, bukan ilustrasi generik.
3. Tidak ada gradien warna, glow, kartu kaca, blob, atau emoji di UI.
4. Teks bicara apa adanya: "Selesai sekitar Senin, 16.00", bukan slogan.
5. Tanpa klaim atau angka yang tidak bisa dibuktikan.

## 2. Warna

| Token | Hex | Peran | Kontras |
|---|---|---|---|
| `bg` | #F5F7F7 | Latar halaman (air bilasan) | - |
| `surface` | #FFFFFF | Nota, kartu, input | - |
| `sunken` | #EBEFF0 | Section selang-seling, skeleton | - |
| `line` | #DCE2E5 | Garis hias | dekoratif |
| `line-strong` | #7E8B93 | Batas input dan kontrol | 3,5:1 di putih |
| `ink` | #16222B | Teks utama | 15,0:1 di bg |
| `ink-2` | #44535E | Teks sekunder | 7,4:1 |
| `muted` | #56646E | Keterangan | 5,7:1 |
| `nila` | #1F4E86 | Aksen: aksi utama, pilihan, fokus | putih di atasnya 8,4:1 |
| `nila-hover` | #183F6D | Hover | 10,7:1 |
| `nila-soft` | #E5EDF6 | Latar pilihan | teks nila 7,1:1 |
| `danger` | #A2302A | Error | 7,0:1 |

Warna status (teks di atas latar lembut). Warna selalu disertai ikon dan label.

| Tahap | Teks | Latar | Kontras | Ikon Lucide |
|---|---|---|---|---|
| Diterima | #46535F | #EDF0F2 | 6,9:1 | `package-check` |
| Disetrika | #66486F | #F2ECF4 | 6,6:1 | `shirt` |
| Dikemas | #7A4F00 | #FBF1DC | 6,3:1 | `package` |
| Siap diambil atau diantar | #1F6446 | #E6F2EC | 6,2:1 | `check` |

Status di luar timeline memakai token yang sudah ada:

| Status | Teks | Latar | Kontras | Ikon Lucide |
|---|---|---|---|---|
| Dipesan | `ink-2` | `sunken` | 6,9:1 | `clipboard-list` |
| Selesai | `ink-2` | `st-diterima-bg` | 6,9:1 | `check-check` |
| Dibatalkan | `danger` | `danger-soft` | 6,1:1 | `x` |

Aturan: teks normal minimal 4,5:1, teks besar dan batas kontrol minimal 3:1. Satu aksen. Dark mode di luar scope.

### `src/app/globals.css` (Tailwind v4)

```css
@import "tailwindcss";
@import "@fontsource-variable/bricolage-grotesque";
@import "@fontsource-variable/plus-jakarta-sans";

@theme {
  --color-bg: #F5F7F7;
  --color-surface: #FFFFFF;
  --color-sunken: #EBEFF0;
  --color-line: #DCE2E5;
  --color-line-strong: #7E8B93;
  --color-ink: #16222B;
  --color-ink-2: #44535E;
  --color-muted: #56646E;
  --color-nila: #1F4E86;
  --color-nila-hover: #183F6D;
  --color-nila-soft: #E5EDF6;
  --color-danger: #A2302A;
  --color-danger-soft: #FBECEB;

  --color-st-diterima: #46535F;   --color-st-diterima-bg: #EDF0F2;
  --color-st-disetrika: #66486F;  --color-st-disetrika-bg: #F2ECF4;
  --color-st-dikemas: #7A4F00;    --color-st-dikemas-bg: #FBF1DC;
  --color-st-siap: #1F6446;       --color-st-siap-bg: #E6F2EC;
  /* status di luar timeline, tanpa hex baru */
  --color-st-dipesan: var(--color-ink-2);    --color-st-dipesan-bg: var(--color-sunken);
  --color-st-selesai: var(--color-ink-2);    --color-st-selesai-bg: var(--color-st-diterima-bg);
  --color-st-dibatalkan: var(--color-danger); --color-st-dibatalkan-bg: var(--color-danger-soft);

  --radius-control: 8px;
  --radius-card: 12px;
  --shadow-nota: 0 1px 2px rgb(22 34 43 / .06), 0 8px 24px -12px rgb(22 34 43 / .14);
  --ease-out-soft: cubic-bezier(.2, .7, .2, 1);
}

@theme inline {
  --font-display: "Bricolage Grotesque Variable", system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans Variable", system-ui, sans-serif;
}

@layer base {
  body { background: var(--color-bg); color: var(--color-ink); font-family: var(--font-sans); }
  :focus-visible { outline: 2px solid var(--color-nila); outline-offset: 2px; }
  .tabular { font-variant-numeric: tabular-nums; }
}

/* Garis lurik: signature */
@utility lurik-top {
  border-top: 6px solid transparent;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-image: repeating-linear-gradient(90deg,
    var(--color-ink) 0 2px, var(--color-surface) 2px 5px,
    var(--color-nila) 5px 11px, var(--color-surface) 11px 13px,
    var(--color-muted) 13px 14px, var(--color-surface) 14px 18px) 6 0 0 0;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Sudut atas `lurik-top` siku, seperti sobekan nota.

## 3. Tipografi

- **Display:** Bricolage Grotesque (judul saja), berkarakter seperti papan nama usaha.
- **UI dan isi:** Plus Jakarta Sans (dirancang untuk Jakarta, terbaca baik di HP).
- Keduanya berlisensi SIL OFL dan dipasang lewat `@fontsource-variable`, jadi build tidak bergantung pada unduhan.

| Peran | Ukuran (fluid 360 ke 1280px) | Line-height | Weight |
|---|---|---|---|
| Hero | `clamp(2rem, 1.41rem + 2.6vw, 3.5rem)` | 1.1 | 600 display |
| H2 | `clamp(1.5rem, 1.30rem + .87vw, 2rem)` | 1.2 | 600 display |
| H3 | 1.25rem | 1.3 | 600 sans |
| Body | 1rem | 1.6 | 400 |
| Label, tombol | .9375rem | 1.4 | 500 |
| Keterangan | .8125rem | 1.5 | 400 |
| Total nota | 2rem | 1.1 | 600, tabular |

- Semua harga, berat, jam, dan kode memakai `tabular-nums`.
- Format: `Rp18.000`, `3,5 kg`, `Sen, 28 Des, 16.00 WIB` (`Intl` dengan `id-ID` dan `Asia/Jakarta`).
- Sentence case. Tanpa label huruf kapital berjarak lebar, tanpa italic untuk penekanan, tanpa teks gradien.
- Kode booking ditampilkan `ABCD EFGH` dengan `letter-spacing: .08em` agar mudah dieja.

## 4. Layout, Spacing, Elevasi

- Grid 4px. Skala: 4, 8, 12, 16, 24, 32, 48, 64, 96.

| Lebar | Kolom | Padding tepi | Jarak section |
|---|---|---|---|
| 360 | 1 | 16 | 48 |
| 768 | 2 | 32 | 64 |
| 1280 | 12 | 48 | 96 |
| 1440 | 12, konten berhenti melebar | auto | 96 |

- Kontainer maksimal 1152px, teks panjang maksimal 65 karakter per baris.
- Radius: kontrol 8, kartu 12. Pill hanya untuk badge status.
- Kedalaman: garis `line` untuk kartu biasa, `shadow-nota` hanya untuk nota. Tanpa shadow berwarna.
- Daftar tarif dibuat seperti daftar harga (baris dan garis), bukan deretan kartu kembar.

## 5. Blueprint Halaman

| Urut | Bagian | Tujuan |
|---|---|---|
| 1 | Header: nama, jam buka, Tarif, Lacak | Info penting di layar pertama |
| 2 | Hero dan nota | Jawab "berapa" lalu kirim WA |
| 3 | Daftar tarif | Transparansi |
| 4 | Empat tahap (label menggantung) | Mengenalkan alur |
| 5 | Area, jam, kontak | Ajak chat |
| 6 | FAQ (sembunyikan bila kosong) | Jawab keraguan |
| 7 | Footer dan catatan privasi | Kepercayaan |

Di 1024px ke atas hero dua kolom, fakta usaha mengisi bawah kolom kiri. Di HP fakta disembunyikan agar nota cepat terlihat. `/tracking` kini berisi penjelasan dan tombol WA; `/mitra` belum dibuat dan tautannya baru dipasang setelah halamannya ada. Form booking kelak menjadi langkah 2 di panel nota.

## 6. Komponen dan State

**Button** (tinggi 44px, radius 8, satu primary per layar)
- default: primary latar nila teks putih, secondary garis `line-strong`
- hover: `nila-hover` atau latar `sunken`
- focus-visible: outline 2px nila, offset 2px
- loading: spinner 16px + "Menyimpan", `aria-busy`, lebar tetap
- empty: disabled dengan alasan tertulis di dekatnya
- error: kembali aktif, pesan di bawah, label "Coba lagi"

**Service Card / baris tarif**
- default: nama, satuan, minimum, durasi, harga rata kanan, tombol "Tambah"
- hover: latar `sunken`
- focus-visible: outline pada tombol
- loading: 3 baris skeleton diam
- empty: "Daftar layanan belum divalidasi pemilik"
- error: "Tarif gagal dimuat" + tombol muat ulang + kontak WA

**Price Calculator (nota)**
- default: baris item, garis putus-putus, total besar, jam selesai
- hover: tombol stepper berlatar `sunken`
- focus-visible: outline per kontrol
- loading: total menampilkan "Menghitung"
- empty: "Pilih layanan untuk mulai menghitung"
- error: "Berat diisi 0,5 sampai 50 kg" atau "Jumlah diisi 1 sampai 50" di bawah field, total disembunyikan
- data belum lengkap: "Jam selesai belum ditentukan", tombol booking diganti "Tanya lewat WA"

**Zone Selector** (radio list, bukan peta)
- default: nama zona, cakupan, ongkir
- hover: latar `sunken`
- focus-visible: outline pada baris
- loading: skeleton 3 baris
- empty: "Antar-jemput belum tersedia, antar langsung ke tempat kami"
- error: "Pilih zona dulu". Terpilih: latar `nila-soft` + tanda centang

**Smart Care Wizard**
- default: satu pertanyaan per layar, pilihan berupa kartu radio 56px
- hover: garis nila
- focus-visible: outline, panah keyboard berfungsi
- loading: tidak ada (rule lokal), teks AI (P2) berlabel "Menyusun saran tambahan"
- empty: "Lanjut" nonaktif sampai ada pilihan
- error: "Kami belum punya rekomendasi untuk ini" + tombol tanya WA

**Booking Summary / WA CTA**
- default: nota berisi kode besar, ringkasan, "Kirim ke WhatsApp", "Salin kode"
- hover: seperti Button
- focus-visible: fokus pindah ke judul ringkasan setelah booking
- loading: "Menyimpan booking"
- empty: tidak ditampilkan sebelum ada booking
- error: "Booking belum tersimpan" + "Coba lagi" + "Kirim lewat WhatsApp saja"

**Status Timeline (label)** (`<ol>`, `aria-current="step"`)
- default: selesai = jepitan terisi, sekarang = lebih besar + warna status, nanti = garis kosong
- hover: tidak ada, bukan elemen interaktif
- focus-visible: hanya pada tombol salin kode
- loading: tali dengan 5 jepitan abu
- empty: form kode + "Kode ada di ringkasan booking kamu"
- error: "Kode tidak ditemukan. Periksa lagi 8 karakternya."

**Form Input** (tinggi 44px, font 16px, label di atas)
- default: garis `line-strong`
- hover: garis `ink-2`
- focus-visible: outline nila
- loading: `readOnly` saat submit
- empty: contoh format sebagai teks bantu, bukan pengganti label
- error: garis `danger`, pesan dengan `aria-describedby`

**Alert / Toast**
- default: ikon + satu kalimat, info dan sukses hilang 4 detik
- hover: timer berhenti
- focus-visible: tombol tutup
- loading: "Memproses"
- empty: wilayah `aria-live` kosong
- error: tidak hilang sendiri, berisi langkah berikutnya

**Daftar di `/mitra`** (kartu di mobile, tabel di 1024px ke atas)
- default: kode, nama, item, selesai, badge status, tombol tahap berikut
- hover: latar `sunken`
- focus-visible: outline per tombol
- loading: 4 baris skeleton, tombol yang diklik berputar
- empty: "Belum ada pesanan dengan status ini"
- error: "Status gagal diubah", nilai lama dipertahankan

## 7. Motion

| Interaksi | Gerak | Durasi |
|---|---|---|
| Hover, warna | `transition-colors` | 120ms |
| Tekan tombol | skala .98 | 80ms |
| Baris nota baru | fade + naik 4px | 180ms |
| Ganti langkah wizard | fade | 180ms |
| Drawer | geser dari bawah | 240ms |
| Jepitan status berubah | skala .9 ke 1 sekali | 240ms |

Satu easing (`ease-out-soft`). Tanpa loop, pantulan, parallax, `transition-all`, atau animasi width/height. Titik "Buka" tidak berdenyut. `prefers-reduced-motion` mematikan semuanya.

## 8. Foto, Ikon, Lisensi

**Daftar foto** (usaha rumahan: cahaya siang dari samping, lensa dibersihkan, izin dulu):
1. Meja setrika dan alatnya, 4:3
2. Pakaian terlipat rapi, 1:1
3. Kemasan siap diambil, 4:3

Hindari tampak depan rumah, nomor rumah, plat kendaraan, dan wajah tanpa izin. Tutupi nama dan nomor di label pelanggan. Ekspor WebP, lebar maksimal 1600px, sekitar 200 KB, pakai `next/image`. Tanpa foto asli, section foto disembunyikan seluruhnya. Jangan memakai foto stok atau gambar AI sebagai "foto outlet".

**Ikon:** hanya Lucide (lisensi ISC), 18px, stroke 1.5, warna mengikuti teks. **Peta:** tombol ke Google Maps atau embed resmi, bukan screenshot peta. **Atribusi:** semua aset (sumber, pembuat, lisensi, tanggal) di `public/ATTRIBUTION.md`. Logo UII dan sekolah hanya untuk kebutuhan lomba (poster dan video).

## 9. Aksesibilitas, Responsif, Expo

- [ ] Target sentuh minimal 44 x 44px
- [ ] Tidak ada scroll horizontal di 360px, zoom 200% tetap terpakai
- [ ] Satu `h1`, urutan heading benar, `lang="id"`, semua input berlabel
- [ ] Status tidak hanya dibedakan lewat warna
- [ ] Alur booking bisa diselesaikan dengan keyboard
- [ ] Laptop booth: kecerahan penuh, cek dari jarak 2 meter, zoom browser 110-125% bila perlu
- [ ] LCP di bawah 2,5 detik pada throttling 4G, CLS di bawah 0,1
- [ ] Hanya 2 keluarga font, komponen klien dipakai seperlunya

## 10. Do dan Don't

| Do | Don't |
|---|---|
| Pakai token warna | Menulis hex baru di komponen |
| Satu tombol primary per layar | Dua CTA sama kuat |
| Baris tarif yang mudah dibandingkan | Deretan kartu ikon identik |
| Ambil teks dan angka dari database | Menulis tarif atau alamat di JSX |
| Kalimat pendek dan spesifik | "Solusi laundry terdepan", "seamless", "AI-powered" |
| Lucide, satu gaya | Emoji sebagai ikon |
| Buat state loading, kosong, error | Hanya jalur sukses |
| Lurik hanya di nota | Lurik di latar, tombol, dan header |

**Uji template:** ganti nama usaha dengan nama kafe. Bila halaman masih terasa cocok, nota, label, atau teksnya belum cukup khas jasa setrika.

## Catatan Tahap 2
- Satu tombol utama per layar: "Isi nota" bergaris, "Lanjut booking" berisi.
- Booking adalah langkah kedua di dalam nota, bukan halaman atau modal baru.
- Ikon Diterima: ClipboardCheck. Ikon Dikemas: Package.
- Banner data lama hanya muncul bila data berumur lebih dari 10 menit dan `/api/health` gagal.
