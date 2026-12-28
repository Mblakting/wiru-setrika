"use client";
import { useEffect, useState } from "react";
import { Minus, Plus, X, ArrowDownToLine, ScanSearch, ShieldCheck } from "lucide-react";
import { MAX_KM, estimate, farRateText, type Method, type Service } from "@/lib/pricing";
import Link from "next/link";
import { doneAt, hoursPerDay, workWeek } from "@/lib/schedule";
import { durationLabel, qtyLabel, rupiah, waktu } from "@/lib/format";
import { feeLabel, orderMessage, waLink } from "@/lib/wa";
import type { Outlet } from "@/lib/supabase/public";
import { BookingForm, type Draft } from "./BookingForm";

const press = "text-[.9375rem] font-medium transition-[color,background-color,scale] duration-120 ease-out-soft active:scale-[.98] active:duration-80";
const icon = { size: 18, strokeWidth: 1.5, "aria-hidden": true } as const;
const square = `grid size-11 shrink-0 place-items-center hover:bg-sunken ${press}`;
const categories = [["kiloan", "Kiloan"], ["express", "Express"], ["satuan", "Satuan"]] as const;
const parse = (v: string) => Number((v || "x").replace(",", "."));
export function Kalkulator({ outlet, services, booking }: { outlet: Outlet; services: Service[]; booking: boolean }) {
  // langkah 2 di panel yang sama; isian nota tetap tersimpan saat kembali
  const [draft, setDraft] = useState<Draft | null>(null);
  const priced = services.filter((s) => s.price !== null);
  const first = (s: Service) => String(s.min_qty);
  const [qty, setQty] = useState<Record<string, string>>(() => (priced[0] ? { [priced[0].slug]: first(priced[0]) } : {}));
  const [method, setMethod] = useState<Method>("antar_sendiri");
  const [distance, setDistance] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // datang dari Smart Care: /?kg=3.5#nota
    const fromCare = setTimeout(() => {
      const kg = Number(new URLSearchParams(window.location.search).get("kg"));
      const target = priced.find((s) => s.slug === "setrika-kiloan");
      if (target && kg >= 0.5 && kg <= 50) setQty((q) => ({ ...q, [target.slug]: String(kg) }));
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
    s.duration_mode === "per_kg" ? (s.duration_hours_per_kg === null ? null : `± ${s.duration_hours_per_kg} jam per kg`) : s.duration_hours === null ? null : durationLabel(s.duration_hours, hoursPerDay(workWeek(outlet.work_start, outlet.work_end), false));
  const facts = [
    cheapest && ["Tarif", `${rupiah(cheapest.price!)} per ${cheapest.unit}, min. ${qtyLabel(cheapest.min_qty, cheapest.unit)}`],
    cheapest && duration(cheapest) && ["Lama", `${duration(cheapest)}, disetrika ${outlet.work_start.replace(":", ".")}-${outlet.work_end.replace(":", ".")}`],
    outlet.address && ["Tempat", outlet.address],
    outlet.service_area && ["Antar-jemput", outlet.service_area],
  ].filter((f): f is string[] => !!f);
  const focusNota = () => {
    const input = document.querySelector<HTMLInputElement>("#nota input[inputmode]");
    (input ?? document.querySelector<HTMLElement>("#nota"))?.focus();
  };

  const km = method === "antar_jemput" && distance.trim() ? parse(distance) : null;
  const kmInvalid = km !== null && !(km >= 0 && km <= MAX_KM);
  const items = priced.filter((s) => s.slug in qty).map((s) => ({ service: s, qty: parse(qty[s.slug]) }));
  const result = estimate(items, { rules: outlet, method, km: kmInvalid ? null : km });
  const done = now && result.hours !== null ? doneAt(now, result.hours, outlet) : null;
  const doneText = done ? waktu(done) : null;
  const needKm = method === "antar_jemput" && (km === null || kmInvalid);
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

  return (
    <>
      <section className="mx-auto grid max-w-[1152px] gap-8 px-4 pt-6 pb-12 md:px-8 md:pb-16 lg:grid-cols-[7fr_5fr] lg:gap-12 xl:px-0 xl:pt-16 xl:pb-24">
        <div className="flex flex-col">
          <h1 className="max-w-[14ch] font-display text-[clamp(2rem,1.41rem+2.6vw,3.5rem)] leading-[1.1] font-semibold text-balance">{outlet.tagline ?? "Tahu biaya sebelum antar"}</h1>
          <p className="mt-4 max-w-[48ch] text-ink-2">Isi perkiraan berat di nota, lalu booking atau kirim lewat WA.</p>
          <ul className="mt-4 grid gap-2 text-[.875rem] text-ink-2">
            <li className="flex items-start gap-2"><ArrowDownToLine {...icon} className="mt-0.5 shrink-0 text-nila" /> <span>Min. 3 kg · sekitar 3 jam/kg · gratis sampai {outlet.free_radius_km} km, lalu {farRateText(outlet)}.</span></li>
            <li className="flex items-start gap-2"><ShieldCheck {...icon} className="mt-0.5 shrink-0 text-nila" /> <span>Pesanan tetap privat; pelacakan tidak menampilkan data pribadi.</span></li>
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button type="button" onClick={focusNota} className={`inline-flex min-h-11 items-center justify-center rounded-control bg-nila px-5 text-surface hover:bg-nila-hover ${press}`}>Isi nota</button>
            <Link href="/tracking" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-line-strong px-4 hover:bg-sunken ${press}`}><ScanSearch {...icon} />Lacak pakaian</Link>
            <Link href="/smart-care" className="inline-flex min-h-11 items-center px-2 text-nila underline underline-offset-4 hover:text-nila-hover">Cek bahan</Link>
          </div>
          {facts.length > 0 && (
            <dl className="mt-8 hidden border-t border-line lg:block">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 border-b border-line py-3"><dt className="text-muted">{label}</dt><dd className="tabular">{value}</dd></div>
              ))}
            </dl>
          )}
        </div>

        <div id="nota" tabIndex={-1} className="lurik-top self-start rounded-b-card bg-surface p-4 shadow-nota md:p-6">
          <div className="flex items-end justify-between gap-4 border-b border-dashed border-line-strong pb-3">
            <div><p className="text-[.8125rem] text-muted">{outlet.brand_name}</p><h2 className="font-display text-xl font-semibold">Nota estimasi</h2></div>
            {now && <p className="tabular text-[.8125rem] text-muted">{waktu(now).split(", ").slice(0, 2).join(", ")}</p>}
          </div>
          {draft ? <BookingForm draft={draft} whatsapp={outlet.whatsapp_number} onBack={() => setDraft(null)} /> : (<>
          {result.lines.length === 0 && (
            <div className="py-4">
              <p className="text-ink-2">{priced.length ? "Nota masih kosong" : "Daftar layanan belum tersedia"}</p>
              {priced[0] && <button type="button" onClick={() => set(priced[0].slug, first(priced[0]))} className={`mt-2 inline-flex min-h-11 items-center rounded-control border border-nila px-4 text-nila hover:bg-nila-soft ${press}`}>Tambah {priced[0].name}</button>}
            </div>
          )}
          <ul>
            {result.lines.map(({ service: s, billed, subtotal }) => (
              <li key={s.slug} className="border-b border-dashed border-line-strong py-4 transition-[opacity,translate] duration-180 ease-out-soft starting:translate-y-1 starting:opacity-0">
                <div className="flex justify-between gap-3">
                  <label htmlFor={s.slug} className="font-medium">{s.name}</label>
                  <span className="tabular">{subtotal === null ? "" : rupiah(subtotal)}</span>
                </div>
                {billed !== null && <p className="tabular text-[.8125rem] text-muted">{qtyLabel(billed, s.unit)} × {rupiah(s.price!)}</p>}
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex rounded-control border border-line-strong">
                    <button type="button" className={`${square} rounded-l-control`} aria-label={`Kurangi ${s.name}`} onClick={() => step(s, -1)}><Minus {...icon} /></button>
                    <input id={s.slug} inputMode={s.unit === "kg" ? "decimal" : "numeric"} value={qty[s.slug].replace(".", ",")} onChange={(e) => set(s.slug, e.target.value)}
                      aria-invalid={billed === null} aria-describedby={billed === null ? `${s.slug}-error` : undefined}
                      className="tabular h-11 w-14 border-x border-line text-center text-base aria-invalid:text-danger" />
                    <button type="button" className={`${square} rounded-r-control`} aria-label={`Tambah ${s.name}`} onClick={() => step(s, 1)}><Plus {...icon} /></button>
                  </div>
                  <span className="text-muted">{s.unit}</span>
                  {Object.keys(qty).length > 1 && <button type="button" aria-label={`Hapus ${s.name}`} className={`ml-auto grid size-11 place-items-center rounded-control text-muted hover:bg-sunken ${press}`}
                    onClick={() => setQty((q) => Object.fromEntries(Object.entries(q).filter(([k]) => k !== s.slug)))}><X {...icon} /></button>
                  }
                </div>
                {billed === null && <p id={`${s.slug}-error`} className="mt-1 text-[.8125rem] text-danger">{s.unit === "kg" ? "Berat diisi 0,5 sampai 50 kg" : "Jumlah diisi 1 sampai 50"}</p>}
                {s.min_qty > 1 && <p className="mt-1 text-[.8125rem] text-muted">{billed !== null && parse(qty[s.slug]) < s.min_qty ? `Minimal ${qtyLabel(s.min_qty, s.unit)}, jadi dihitung ${qtyLabel(billed, s.unit)}` : `Minimal ${qtyLabel(s.min_qty, s.unit)}`}</p>}
              </li>
            ))}
          </ul>
          <fieldset className="border-b border-dashed border-line-strong py-4">
            <legend className="float-left mb-1 w-full font-medium">Pengambilan</legend>
            {([["antar_sendiri", "Antar sendiri ke tempat kami"], ["antar_jemput", "Antar-jemput"]] as const).map(([value, label]) => (
              <label key={value} className="flex min-h-11 clear-left items-center gap-3">
                <input type="radio" name="metode" value={value} checked={method === value} onChange={() => { setNow(new Date()); setMethod(value); }} className="size-4 accent-nila" />{label}
              </label>
            ))}
            {method === "antar_jemput" && (
              <div className="mt-1">
                <label htmlFor="jarak" className="text-[.8125rem] text-muted">Perkiraan jarak dari Kec. Ngawen (km)</label>
                <input id="jarak" inputMode="decimal" value={distance} onChange={(e) => setDistance(e.target.value)} aria-invalid={kmInvalid} className="tabular mt-1 h-11 w-full rounded-control border border-line-strong px-3 text-base aria-invalid:text-danger" />
                <p className={`mt-1 text-[.8125rem] ${kmInvalid ? "text-danger" : "text-muted"}`}>{kmInvalid ? `Isi 0 sampai ${MAX_KM} km` : `Gratis sampai ${outlet.free_radius_km} km, lebih jauh ${farRateText(outlet)}. Ongkir final dikonfirmasi saat jemput.`}</p>
              </div>
            )}
          </fieldset>
          {method === "antar_jemput" && (
            <p className="flex justify-between gap-3 border-b border-dashed border-line-strong py-3"><span>Ongkir</span><span className="tabular">{needKm ? "isi jarak" : feeLabel(result.fee)}</span></p>
          )}
          {result.total !== null && (
            <div className="pt-4">
              <p className="flex flex-wrap items-end justify-between gap-x-4" aria-live="polite"><span className="text-ink-2">Estimasi total</span><span className="tabular ml-auto text-[2rem] leading-[1.1] font-semibold">{rupiah(result.total)}</span></p>
              <p className="tabular mt-3 text-ink-2">{result.hours !== null && !now ? "Menghitung" : doneText ? `Bila ${method === "antar_jemput" ? "dijemput" : "diantar"} sekarang, selesai sekitar ${doneText.replace(/ WIB$/, "\u00a0WIB")}` : "Jam selesai dikonfirmasi lewat WA"}</p>
              {result.fee === null && !needKm && <p className="mt-1 text-[.8125rem] text-muted">Total belum termasuk ongkir.</p>}
              <p className="mt-1 text-[.8125rem] text-muted">Berat akhir ditimbang saat pakaian diterima.</p>
            </div>
          )}
          {result.total !== null && !needKm && booking && result.hours !== null ? (
            <div className="mt-4 grid gap-2">
              <button type="button" onClick={startBooking} className={`flex min-h-11 items-center justify-center rounded-control bg-nila text-surface hover:bg-nila-hover ${press}`}>Lanjut booking</button>
              {outlet.whatsapp_number && <a href={waLink(outlet.whatsapp_number, message)} target="_blank" rel="noopener noreferrer" className={`flex min-h-11 items-center justify-center rounded-control border border-line-strong font-medium hover:bg-sunken ${press}`}>Kirim nota lewat WA</a>}
            </div>
          ) : result.total !== null && !needKm && outlet.whatsapp_number ? (
            <a href={waLink(outlet.whatsapp_number, message)} target="_blank" rel="noopener noreferrer" className={`mt-4 flex min-h-11 items-center justify-center rounded-control bg-nila text-surface hover:bg-nila-hover ${press}`}>Kirim nota lewat WA</a>
          ) : (
            <p className="mt-4 text-[.8125rem] text-muted">{needKm ? "Isi perkiraan jarak dulu" : outlet.whatsapp_number ? "Lengkapi nota untuk melanjutkan" : "Pemesanan belum aktif, menunggu nomor WA"}</p>
          )}
          </>)}
        </div>
      </section>

      <section id="layanan" className="bg-sunken py-12 md:py-16 xl:py-24">
        <div className="mx-auto max-w-[1152px] px-4 md:px-8 xl:px-0">
          <h2 className="font-display text-[clamp(1.5rem,1.3rem+.87vw,2rem)] leading-tight font-semibold">Daftar tarif</h2>
          {services.length === 0 && <p className="mt-4">Daftar layanan belum tersedia</p>}
          {categories.filter(([c]) => services.some((s) => s.category === c)).map(([c, label]) => (
            <div key={c} className="mt-8 grid gap-2 lg:grid-cols-[1fr_3fr]">
              <h3 className="text-xl font-semibold">{label}</h3>
              <ul className="border-t border-line">
                {services.filter((s) => s.category === c).map((s) => (
                  <li key={s.slug} className={`grid items-center gap-x-3 border-b border-line py-3 ${s.price === null ? "grid-cols-[1fr_minmax(0,9rem)]" : "grid-cols-[1fr_auto_4rem]"}`}>
                    <div>
                      <p className="font-medium">{s.name}</p>
                      <p className="text-[.8125rem] text-muted">per {s.unit}{s.min_qty > 1 && `, min. ${qtyLabel(s.min_qty, s.unit)}`}{duration(s) && `, ${duration(s)}`}</p>
                    </div>
                    <p className="tabular text-right">{s.price === null ? "Tarif belum divalidasi pemilik" : rupiah(s.price)}</p>
                    {s.price !== null && <button type="button" disabled={s.slug in qty} onClick={() => set(s.slug, first(s))} className={`min-h-11 text-right text-nila underline underline-offset-4 hover:text-nila-hover disabled:text-muted disabled:no-underline ${press}`}>{s.slug in qty ? "Di nota" : "Tambah"}</button>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
