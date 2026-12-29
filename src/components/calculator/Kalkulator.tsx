"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  Minus,
  Plus,
  ScanSearch,
  ShieldCheck,
  Shirt,
  Sparkles,
  Store,
  Truck,
  X,
} from "lucide-react";
import { MAX_KM, estimate, farRateText, type Method, type Service } from "@/lib/pricing";
import { doneAt, hoursPerDay, isWithinWorkHours, workWeek } from "@/lib/schedule";
import { durationLabel, estimateTimeLabel, kmLabel, qtyLabel, rupiah, waktu } from "@/lib/format";
import { feeLabel, orderMessage, waLink } from "@/lib/wa";
import type { Outlet } from "@/lib/supabase/public";
import { careNoteFromCode } from "@/lib/care-rules";
import { BookingForm, type BookingValues, type Draft } from "./BookingForm";

const press = "transition-[color,background-color,border-color,scale] duration-120 ease-out-soft active:scale-[.98] active:duration-80";
const categories = [["kiloan", "Kiloan"], ["express", "Express"], ["satuan", "Satuan"]] as const;
type CatFilter = "all" | (typeof categories)[number][0];
const parse = (v: string) => Number((v || "x").replace(",", "."));

export function Kalkulator({ outlet, services, booking }: { outlet: Outlet; services: Service[]; booking: boolean }) {
  // langkah 2 di panel yang sama; isian nota tetap tersimpan saat kembali
  const [draft, setDraft] = useState<Draft | null>(null);
  const [bookingValues, setBookingValues] = useState<BookingValues>({ name: "", whatsapp: "", address: "", pickupAt: "", notes: "", consent: false });
  const [careApplied, setCareApplied] = useState(false);
  const [catFilter, setCatFilter] = useState<CatFilter>("all");
  const priced = services.filter((s) => s.price !== null);
  const first = (s: Service) => String(s.min_qty);
  const [qty, setQty] = useState<Record<string, string>>(() => (priced[0] ? { [priced[0].slug]: first(priced[0]) } : {}));
  const [method, setMethod] = useState<Method>("antar_sendiri");
  const [distance, setDistance] = useState("");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Prefill dari Smart Care diperiksa setelah mount agar SSR tetap stabil.
    const fromCare = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const rawKg = Number(params.get("kg"));
      const target = priced.find((s) => s.slug === "setrika-kiloan");
      if (target && Number.isFinite(rawKg) && rawKg >= target.min_qty && rawKg <= 50) {
        const kg = Math.round(rawKg * 10) / 10;
        if (kg >= target.min_qty) setQty((q) => ({ ...q, [target.slug]: String(kg) }));
      }
      const careNote = careNoteFromCode(params.get("care"));
      if (careNote) {
        setBookingValues((values) => values.notes ? values : { ...values, notes: careNote });
        setCareApplied(true);
      }
      setNow(new Date());
    });
    const every = setInterval(() => setNow(new Date()), 60_000);
    return () => {
      clearTimeout(fromCare);
      clearInterval(every);
    };
    // daftar layanan tidak berubah selama halaman terbuka
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cheapest = priced.filter((s) => s.category === "kiloan").sort((a, b) => a.price! - b.price!)[0];
  const duration = (s: Service) =>
    s.duration_mode === "per_kg"
      ? s.duration_hours_per_kg === null
        ? null
        : `± ${s.duration_hours_per_kg} jam per kg`
      : s.duration_hours === null
        ? null
        : durationLabel(s.duration_hours, hoursPerDay(workWeek(outlet.work_start, outlet.work_end), false));

  const facts = [
    cheapest && {
      key: "Tarif",
      value: `${rupiah(cheapest.price!)} / ${cheapest.unit}`,
      note: `Min. ${qtyLabel(cheapest.min_qty, cheapest.unit)}`,
      Icon: Shirt,
    },
    cheapest && duration(cheapest) && {
      key: "Durasi",
      value: duration(cheapest)!,
      note: `Disetrika ${outlet.work_start.replace(":", ".")}–${outlet.work_end.replace(":", ".")}`,
      Icon: Clock,
    },
    {
      key: "Antar-jemput",
      value: `Gratis ≤ ${outlet.free_radius_km} km`,
      note: farRateText(outlet),
      Icon: Truck,
    },
    outlet.address && {
      key: "Lokasi",
      value: outlet.address,
      note: outlet.service_area ?? "Layanan setrika saja",
      Icon: MapPin,
    },
  ].filter(Boolean) as { key: string; value: string; note: string; Icon: typeof Shirt }[];

  const focusNota = () => {
    const el = document.querySelector<HTMLElement>("#nota");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    setTimeout(() => el?.focus({ preventScroll: true }), reduced ? 0 : 180);
  };

  const km = method === "antar_jemput" && distance.trim() ? parse(distance) : null;
  const kmInvalid = km !== null && !(km >= 0 && km <= MAX_KM);
  const items = priced.filter((s) => s.slug in qty).map((s) => ({ service: s, qty: parse(qty[s.slug]) }));
  const result = estimate(items, { rules: outlet, method, km: kmInvalid ? null : km });
  const done = now && result.hours !== null ? doneAt(now, result.hours, outlet) : null;
  const doneText = done && now ? estimateTimeLabel(now, done) : null;
  const needKm = method === "antar_jemput" && (km === null || kmInvalid);
  const extraKm = km !== null && km > outlet.free_radius_km ? Math.ceil(km - outlet.free_radius_km - 1e-9) : 0;
  const deliveryLabel = needKm
    ? "Isi jarak"
    : extraKm > 0 && result.fee !== null && outlet.delivery_rate_per_km !== null && outlet.delivery_rate_per_kg === false
      ? `+${extraKm} km lebih × ${rupiah(outlet.delivery_rate_per_km)} = ${rupiah(result.fee)}`
      : km !== null && km <= outlet.free_radius_km
        ? `Gratis (≤ ${outlet.free_radius_km} km)`
        : feeLabel(result.fee);
  const order = result.total === null ? null : {
    brand: outlet.brand_name,
    lines: result.lines.map((l) => ({ name: l.service.name, qty: l.billed!, unit: l.service.unit, subtotal: l.subtotal! })),
    method, km, fee: result.fee, total: result.total, done: doneText,
  };
  const message = order ? orderMessage(order) : "";
  const startBooking = () => order && setDraft({ items: result.lines.map((l) => ({ serviceId: l.service.id, qty: l.billed! })), method, distanceKm: km, order });

  const set = (slug: string, v: string) => {
    setNow(new Date());
    setQty((q) => ({ ...q, [slug]: v }));
  };
  const step = (s: Service, d: number) => {
    const size = s.unit === "kg" ? 0.5 : 1;
    const raw = (parse(qty[s.slug]) || 0) + d * size;
    const clean = s.unit === "kg" ? Math.round(raw * 100) / 100 : Math.round(raw);
    set(s.slug, String(Math.min(50, Math.max(s.min_qty, clean))));
  };

  const activeCategories = categories.filter(([c]) => services.some((s) => s.category === c));
  const filteredServices = catFilter === "all" ? services : services.filter((s) => s.category === catFilter);

  return (
    <>
      {/* Ringkasan layanan dan nota estimasi */}
      <section className="mx-auto max-w-[1280px] px-4 pb-6 pt-4 sm:px-6 sm:pb-12 sm:pt-8 md:pb-16 md:pt-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-3 border-b border-line pb-5 sm:mb-8 sm:gap-5 sm:pb-6 lg:mb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <h1 className="max-w-[18ch] font-display text-[clamp(2rem,1.35rem+2.8vw,3.1rem)] leading-[1.06] font-bold tracking-tight text-ink text-balance">
              {outlet.tagline ?? "Tahu biaya sebelum antar"}
            </h1>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-ink-2">
              Jasa setrika saja (tanpa cuci) di {outlet.address ?? "Ngawen, Klaten"}. Hitung perkiraan biaya, ongkir, dan waktu selesai sebelum mengantar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
            <button
              type="button"
              onClick={focusNota}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-nila px-5 text-[13.5px] font-semibold text-surface hover:bg-nila-hover ${press}`}
            >
              <span>Isi nota</span>
              <ArrowDown size={15} strokeWidth={2} aria-hidden />
            </button>
            <Link
              href="/tracking"
              className={`hidden min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-[13.5px] font-semibold text-ink shadow-card hover:border-nila hover:text-nila sm:inline-flex ${press}`}
            >
              <ScanSearch size={15} strokeWidth={1.75} aria-hidden />
              <span>Lacak pakaian</span>
            </Link>
            <Link
              href="/smart-care"
              className={`hidden min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-[13.5px] font-semibold text-ink shadow-card hover:border-nila hover:text-nila sm:inline-flex ${press}`}
            >
              <Sparkles size={15} strokeWidth={1.75} className="text-nila" aria-hidden />
              <span>Cek bahan</span>
            </Link>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[7fr_5fr] lg:items-start lg:gap-10">
          <div className="flex flex-col gap-5">
            {/* Ringkasan fakta layanan pada layar lebar */}
            {facts.length > 0 && (
              <div className="hidden overflow-hidden rounded-stage border border-line bg-sunken p-7 lg:block">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <p className="text-[12px] font-semibold text-muted">Ringkasan layanan</p>
                  <Link href="#layanan" className="inline-flex items-center gap-1 text-[13px] font-semibold text-nila hover:underline underline-offset-4">
                    <span>Lihat daftar tarif</span>
                    <ArrowRight size={14} strokeWidth={2} aria-hidden />
                  </Link>
                </div>

                <div className="relative pt-1">
                  <div aria-hidden className="rail-bar h-2.5 w-full rounded-full">
                    <div className="flex h-full items-center justify-between px-1">
                      <span className="size-1.5 rounded-full bg-ink-2/50" />
                      <span className="size-1.5 rounded-full bg-ink-2/50" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 xl:grid-cols-2">
                    {facts.map(({ key, value, note, Icon }, idx) => (
                      <div key={key} className="flex flex-col items-center">
                        <span
                          aria-hidden
                          className={`w-[2px] bg-line-strong/70 ${idx % 2 ? "h-7" : "h-4"}`}
                        />
                        <div className="flex w-full flex-col rounded-2xl border border-line bg-surface p-4 shadow-card transition-[border-color,translate] duration-180 ease-out-soft hover:-translate-y-0.5 hover:border-nila/40">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-nila-tint px-2.5 py-0.5 text-[11px] font-semibold text-nila">
                              {key}
                            </span>
                            <Icon size={17} strokeWidth={1.75} className="text-muted" aria-hidden />
                          </div>
                          <p className="tabular mt-3 text-[16px] font-bold leading-snug text-ink">{value}</p>
                          <p className="mt-1 text-[12.5px] leading-snug text-ink-2">{note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Jaminan privasi singkat */}
            <div className="hidden items-center justify-between gap-4 rounded-card border border-line bg-surface px-5 py-4 shadow-card lg:flex">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-nila-tint text-nila">
                  <ShieldCheck size={18} strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-ink">Privasi pesanan terjaga</p>
                  <p className="text-[13px] text-ink-2">Halaman lacak publik hanya menampilkan status, tanpa nama, nomor WA, atau alamat.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Nota Estimasi — momen utama Wiru dengan signature lurik-top */}
          <div
            id="nota"
            tabIndex={-1}
            className="lurik-top scroll-mt-24 self-start rounded-b-card border border-t-0 border-line bg-surface p-5 shadow-nota sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-dashed border-line-strong/70 pb-4">
              <div>
                <p className="text-[12px] font-semibold text-muted">{outlet.brand_name}</p>
                <h2 className="mt-0.5 font-display text-2xl font-bold tracking-tight text-ink">Nota estimasi</h2>
              </div>
              {now && (
                <span className="tabular shrink-0 rounded-full bg-sunken px-3 py-1 text-[12px] font-medium text-ink-2">
                  {waktu(now).split(", ").slice(0, 2).join(", ")}
                </span>
              )}
            </div>

            {draft ? (
              <>
                {careApplied && bookingValues.notes && (
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-nila-tint px-3 py-2 text-[13px] text-nila">
                    <span className="font-semibold">Saran bahan ikut dicatat</span>
                    <button type="button" onClick={() => { setBookingValues((values) => ({ ...values, notes: "" })); setCareApplied(false); }} className="min-h-11 rounded-full px-3 font-semibold underline underline-offset-2">Hapus</button>
                  </div>
                )}
                <BookingForm
                  draft={draft}
                  whatsapp={outlet.whatsapp_number}
                  values={bookingValues}
                  onValuesChange={(values) => {
                    if (values.notes !== bookingValues.notes) setCareApplied(false);
                    setBookingValues(values);
                  }}
                  onBack={() => setDraft(null)}
                />
              </>
            ) : (
              <>
                {result.lines.length === 0 && (
                  <div className="py-6 text-center">
                    <p className="text-[15px] text-ink-2">{priced.length ? "Nota masih kosong" : "Daftar layanan belum tersedia"}</p>
                    {priced[0] && (
                      <button
                        type="button"
                        onClick={() => set(priced[0].slug, first(priced[0]))}
                        className={`mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-nila bg-nila-tint px-5 text-[14px] font-semibold text-nila hover:bg-nila-soft ${press}`}
                      >
                        <Plus size={16} strokeWidth={2} aria-hidden />
                        <span>Tambah {priced[0].name}</span>
                      </button>
                    )}
                  </div>
                )}

                <ul>
                  {result.lines.map(({ service: s, billed, subtotal }) => (
                    <li
                      key={s.slug}
                      className="border-b border-dashed border-line-strong/70 py-4 transition-[opacity,translate] duration-180 ease-out-soft starting:translate-y-1 starting:opacity-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <label htmlFor={s.slug} className="text-[15px] font-semibold text-ink">{s.name}</label>
                          {billed !== null && (
                            <p className="tabular mt-0.5 text-[12.5px] text-muted">
                              {qtyLabel(billed, s.unit)} × {rupiah(s.price!)}
                            </p>
                          )}
                        </div>
                        <span className="tabular text-[16px] font-bold text-ink">
                          {subtotal === null ? "" : rupiah(subtotal)}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2.5">
                        <div className="inline-flex items-center rounded-full border border-line bg-sunken p-1">
                          <button
                            type="button"
                            aria-label={`Kurangi ${s.name}`}
                            onClick={() => step(s, -1)}
                            className={`grid size-10 shrink-0 place-items-center rounded-full bg-surface text-ink shadow-card hover:bg-nila-tint hover:text-nila ${press}`}
                          >
                            <Minus size={16} strokeWidth={2} aria-hidden />
                          </button>
                          <input
                            id={s.slug}
                            inputMode={s.unit === "kg" ? "decimal" : "numeric"}
                            value={qty[s.slug].replace(".", ",")}
                            onChange={(e) => set(s.slug, e.target.value)}
                            aria-invalid={billed === null}
                            aria-describedby={billed === null ? `${s.slug}-error` : undefined}
                            className="tabular h-10 w-14 bg-transparent text-center text-base font-bold text-ink outline-none aria-invalid:text-danger"
                          />
                          <button
                            type="button"
                            aria-label={`Tambah ${s.name}`}
                            onClick={() => step(s, 1)}
                            className={`grid size-10 shrink-0 place-items-center rounded-full bg-surface text-ink shadow-card hover:bg-nila-tint hover:text-nila ${press}`}
                          >
                            <Plus size={16} strokeWidth={2} aria-hidden />
                          </button>
                        </div>
                        <span className="text-[14px] font-medium text-muted">{s.unit}</span>
                        {Object.keys(qty).length > 1 && (
                          <button
                            type="button"
                            aria-label={`Hapus ${s.name}`}
                            onClick={() => setQty((q) => Object.fromEntries(Object.entries(q).filter(([k]) => k !== s.slug)))}
                            className={`ml-auto grid size-11 place-items-center rounded-full text-muted hover:bg-danger-soft hover:text-danger ${press}`}
                          >
                            <X size={18} strokeWidth={1.75} aria-hidden />
                          </button>
                        )}
                      </div>

                      {billed === null && (
                        <p id={`${s.slug}-error`} className="mt-2 text-[13px] font-medium text-danger">
                          {s.unit === "kg" ? "Berat diisi 0,5 sampai 50 kg" : "Jumlah diisi 1 sampai 50"}
                        </p>
                      )}
                      {s.min_qty > 1 && (
                        <p className="mt-2 text-[12.5px] text-muted">
                          {billed !== null && parse(qty[s.slug]) < s.min_qty
                            ? `Minimal ${qtyLabel(s.min_qty, s.unit)}, jadi dihitung ${qtyLabel(billed, s.unit)}`
                            : `Minimal ${qtyLabel(s.min_qty, s.unit)}`}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>

                <fieldset className="border-b border-dashed border-line-strong/70 py-4">
                  <legend className="mb-2.5 text-[14px] font-semibold text-ink">Pengambilan</legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {([
                      ["antar_sendiri", "Antar sendiri", "Ke tempat kami", Store],
                      ["antar_jemput", "Antar-jemput", `Gratis ≤ ${outlet.free_radius_km} km`, Truck],
                    ] as const).map(([value, title, sub, OptionIcon]) => {
                      const selected = method === value;
                      return (
                        <label
                          key={value}
                          className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors ${
                            selected
                              ? "border-nila bg-nila-tint text-ink"
                              : "border-line bg-surface text-ink-2 hover:border-line-strong hover:bg-sunken"
                          }`}
                        >
                          <input
                            type="radio"
                            name="metode"
                            value={value}
                            checked={selected}
                            onChange={() => { setNow(new Date()); setMethod(value); }}
                            className="sr-only"
                          />
                          <span className={`grid size-8 shrink-0 place-items-center rounded-full ${selected ? "bg-nila text-surface" : "bg-sunken text-muted"}`}>
                            <OptionIcon size={15} strokeWidth={1.75} aria-hidden />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block text-[13.5px] font-semibold text-ink">{title}</span>
                            <span className="block text-[11.5px] text-muted">{sub}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {method === "antar_jemput" && (
                    <div className="mt-3 rounded-xl bg-sunken p-3">
                      <label htmlFor="jarak" className="text-[12.5px] font-semibold text-ink">
                        Perkiraan jarak dari Kec. Ngawen (km)
                      </label>
                      <input
                        id="jarak"
                        inputMode="decimal"
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        aria-invalid={kmInvalid}
                        placeholder="Contoh: 5"
                        className="tabular mt-1.5 h-11 w-full rounded-control border border-line-strong bg-surface px-3.5 text-base text-ink aria-invalid:border-danger"
                      />
                      <p className={`mt-1.5 text-[12.5px] leading-snug ${kmInvalid ? "font-medium text-danger" : "text-muted"}`}>
                        {kmInvalid
                          ? `Isi 0 sampai ${MAX_KM} km`
                          : `Gratis sampai ${outlet.free_radius_km} km, lebih jauh ${farRateText(outlet)}. Ongkir final dikonfirmasi saat jemput.`}
                      </p>
                    </div>
                  )}
                </fieldset>

                {method === "antar_jemput" && (
                  <p className="flex items-center justify-between gap-3 border-b border-dashed border-line-strong/70 py-3 text-[14px]">
                    <span className="text-ink-2">Ongkir</span>
                    <span className="tabular text-right font-semibold text-ink">{deliveryLabel}</span>
                  </p>
                )}

                {result.total !== null && (
                  <div className="pt-4">
                    <p className="flex flex-wrap items-end justify-between gap-x-4" aria-live="polite">
                      <span className="text-[14px] font-medium text-ink-2">Estimasi total</span>
                      <span className="tabular ml-auto font-display text-[2.1rem] leading-[1.05] font-bold tracking-tight text-ink">
                        {rupiah(result.total)}
                      </span>
                    </p>
                    <p className="tabular mt-3 rounded-xl bg-nila-tint px-3.5 py-2.5 text-[13.5px] leading-snug text-ink">
                      {result.hours !== null && !now
                        ? "Menghitung..."
                        : doneText
                          ? `Selesai: ${doneText}`
                          : "Jam selesai dikonfirmasi lewat WA"}
                    </p>
                    {now && !isWithinWorkHours(now, outlet) && (
                      <p className="mt-2 text-[12.5px] text-muted">
                        Order di luar jam setrika mulai dikerjakan pukul {outlet.work_start.replace(":", ".")} WIB.
                      </p>
                    )}
                    {result.fee === null && !needKm && (
                      <p className="mt-2 text-[12.5px] text-muted">Total belum termasuk ongkir.</p>
                    )}
                  </div>
                )}

                {result.total !== null && !needKm && booking && result.hours !== null ? (
                  <div className="mt-5 grid gap-2.5">
                    <button
                      type="button"
                      onClick={startBooking}
                      className={`flex min-h-12 items-center justify-center gap-2 rounded-full bg-nila px-5 text-[14.5px] font-semibold text-surface hover:bg-nila-hover ${press}`}
                    >
                      <span>Lanjut booking</span>
                      <ArrowRight size={16} strokeWidth={2} aria-hidden />
                    </button>
                  </div>
                ) : (
                  <p className="mt-4 rounded-xl bg-sunken px-3.5 py-2.5 text-center text-[13px] text-muted">
                    {needKm ? "Isi perkiraan jarak dulu" : !booking ? "Booking online belum aktif, kirim lewat WA" : outlet.whatsapp_number ? "Lengkapi nota untuk melanjutkan" : "Pemesanan belum aktif, menunggu nomor WA"}
                  </p>
                )}
                {result.total !== null && !needKm && outlet.whatsapp_number && (
                  <a
                    href={waLink(outlet.whatsapp_number, message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-2.5 flex min-h-11 items-center justify-center rounded-full border border-line-strong bg-surface px-5 text-[14px] font-semibold text-ink hover:border-ink-2 hover:bg-sunken ${press}`}
                  >
                    Tanya / kirim estimasi WA
                  </a>
                )}
                <section aria-labelledby="cara-hitung" className="mt-5 border-t border-line pt-4">
                  <h3 id="cara-hitung" className="font-display text-base font-bold text-ink">Cara Wiru menghitung</h3>
                  <ul className="mt-2 grid gap-1.5 text-[12.5px] leading-snug text-ink-2">
                    <li>Total perkiraan dihitung ulang di server saat booking.</li>
                    <li>Berat akhir ditimbang saat pakaian diterima.</li>
                    <li>
                      Ongkir gratis sampai {kmLabel(outlet.free_radius_km)}; selebihnya {outlet.delivery_rate_per_km === null
                        ? "dikonfirmasi lewat WA"
                        : `${rupiah(outlet.delivery_rate_per_km)} per km lebih${outlet.delivery_rate_per_kg ? " per kg" : ", tidak dikali berat"}`}.
                    </li>
                    <li>Kode lacak hanya menampilkan tahap, tanpa nama, nomor WA, atau alamat.</li>
                  </ul>
                </section>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Daftar tarif: baris layanan dapat dibandingkan langsung. */}
      <section id="layanan" className="scroll-mt-20 border-t border-line bg-surface py-14 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-[clamp(1.5rem,1.25rem+1vw,2rem)] leading-[1.15] font-bold tracking-tight text-ink">
                Daftar tarif
              </h2>
              <p className="mt-1.5 max-w-[56ch] text-[15px] text-ink-2">
                Bandingkan layanan berdasarkan satuan, minimum order, dan perkiraan waktu pengerjaan.
              </p>
            </div>
            {services.length > 1 && (
              <p className="tabular text-[13.5px] text-muted">
                <strong className="font-bold text-ink">{filteredServices.length}</strong> layanan
              </p>
            )}
          </div>

          {/* Filter pill mobile / tablet */}
          {activeCategories.length > 1 && (
            <div className="mb-5 flex flex-wrap gap-2 xl:hidden" role="group" aria-label="Filter kategori layanan">
              <button
                type="button"
                aria-pressed={catFilter === "all"}
                onClick={() => setCatFilter("all")}
                className={`min-h-10 rounded-full px-4 text-[13px] font-semibold transition-colors ${
                  catFilter === "all"
                    ? "bg-ink text-surface"
                    : "border border-line bg-surface text-ink-2 hover:border-nila hover:text-nila"
                }`}
              >
                Semua
              </button>
              {activeCategories.map(([c, label]) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={catFilter === c}
                  onClick={() => setCatFilter(c)}
                  className={`min-h-10 rounded-full px-4 text-[13px] font-semibold transition-colors ${
                    catFilter === c
                      ? "bg-ink text-surface"
                      : "border border-line bg-surface text-ink-2 hover:border-nila hover:text-nila"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          <div className={activeCategories.length > 1 ? "xl:grid xl:grid-cols-[260px_1fr] xl:gap-10" : "min-w-0"}>
            {activeCategories.length > 1 && <aside className="hidden space-y-7 xl:block">
              <div>
                <h3 className="mb-3 text-[12px] font-semibold text-muted">Kategori</h3>
                <ul className="space-y-0.5 text-[13.5px]">
                  <li>
                    <button
                      type="button"
                      onClick={() => setCatFilter("all")}
                      className={`flex min-h-10 w-full items-center justify-between rounded-lg px-2.5 text-left transition-colors ${
                        catFilter === "all"
                          ? "bg-nila-tint font-semibold text-nila"
                          : "text-ink-2 hover:bg-sunken hover:text-ink"
                      }`}
                    >
                      <span>Semua kategori</span>
                      {catFilter === "all" && <ChevronRight size={15} strokeWidth={2} aria-hidden />}
                    </button>
                  </li>
                  {activeCategories.map(([c, label]) => (
                    <li key={c}>
                      <button
                        type="button"
                        onClick={() => setCatFilter(c)}
                        className={`flex min-h-10 w-full items-center justify-between rounded-lg px-2.5 text-left transition-colors ${
                          catFilter === c
                            ? "bg-nila-tint font-semibold text-nila"
                            : "text-ink-2 hover:bg-sunken hover:text-ink"
                        }`}
                      >
                        <span>{label}</span>
                        {catFilter === c && <ChevronRight size={15} strokeWidth={2} aria-hidden />}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-6">
                <h3 className="mb-3 text-[12px] font-semibold text-muted">Layanan cepat</h3>
                <ul className="space-y-0.5 text-[13.5px] text-ink-2">
                  <li>
                    <button type="button" onClick={focusNota} className="flex min-h-11 w-full items-center rounded-lg px-2.5 text-left hover:bg-sunken hover:text-ink">
                      Kalkulator nota
                    </button>
                  </li>
                  <li>
                    <Link href="/smart-care" className="flex min-h-11 items-center rounded-lg px-2.5 hover:bg-sunken hover:text-ink">
                      Cek bahan pakaian
                    </Link>
                  </li>
                  <li>
                    <Link href="/tracking" className="flex min-h-11 items-center rounded-lg px-2.5 hover:bg-sunken hover:text-ink">
                      Lacak kode booking
                    </Link>
                  </li>
                </ul>
              </div>

            </aside>}

            {/* Daftar harga terstruktur — mudah dibandingkan, bukan deretan kartu kembar */}
            <div className="min-w-0">
              {services.length === 0 ? (
                <div className="rounded-card border border-dashed border-line-strong bg-sunken p-8 text-center">
                  <p className="text-[15px] text-ink-2">Daftar layanan belum tersedia</p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
                  <ul className="divide-y divide-line">
                    {filteredServices.map((s) => {
                      const inNota = s.slug in qty;
                      const catName = categories.find(([c]) => c === s.category)?.[1] ?? s.category;
                      return (
                        <li
                          key={s.slug}
                          className="flex flex-col gap-3 p-4 transition-colors duration-120 ease-out-soft hover:bg-sunken/70 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-6 sm:py-5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-sunken px-2.5 py-0.5 text-[11px] font-semibold text-ink-2">
                                {catName}
                              </span>
                              <p className="text-[16px] font-bold text-ink">{s.name}</p>
                            </div>
                            <p className="mt-1 text-[13.5px] text-muted">
                              per {s.unit}
                              {s.min_qty > 1 && ` · min. ${qtyLabel(s.min_qty, s.unit)}`}
                              {duration(s) && ` · ${duration(s)}`}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <p className={`tabular text-right ${s.price === null ? "text-[13px] text-muted" : "text-[18px] font-bold text-ink"}`}>
                              {s.price === null ? "Tarif belum divalidasi pemilik" : rupiah(s.price)}
                            </p>
                            {s.price !== null && (
                              <button
                                type="button"
                                onClick={() => inNota ? focusNota() : set(s.slug, first(s))}
                                className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[13px] font-semibold ${press} ${
                                  inNota
                                    ? "border border-st-siap/30 bg-st-siap-bg text-st-siap"
                                    : "border border-line bg-surface text-ink hover:border-nila hover:bg-nila-tint hover:text-nila"
                                }`}
                              >
                                {inNota ? (
                                  <>
                                    <Check size={14} strokeWidth={2.25} aria-hidden />
                                    <span>Lihat di nota</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus size={14} strokeWidth={2.25} aria-hidden />
                                    <span>Tambah</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
