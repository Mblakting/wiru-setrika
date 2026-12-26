"use client";
import { useEffect, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { estimate, type Service } from "@/lib/pricing";
import Link from "next/link";
import { estimateDone, hoursPerDay } from "@/lib/schedule";
import { durationLabel, qtyLabel, rupiah, waktu } from "@/lib/format";
import { orderMessage, waLink } from "@/lib/wa";
import type { Outlet } from "@/lib/supabase/public";

const press = "text-[.9375rem] font-medium transition-[color,background-color,scale] duration-120 ease-out-soft active:scale-[.98] active:duration-80";
const icon = { size: 18, strokeWidth: 1.5, "aria-hidden": true } as const;
const square = `grid size-11 shrink-0 place-items-center hover:bg-sunken ${press}`;
const categories = [["kiloan", "Kiloan"], ["express", "Express"], ["satuan", "Satuan"]] as const;
const parse = (v: string) => Number((v || "x").replace(",", "."));
// Minimal yang belum divalidasi tidak diterapkan.
const unverifiedMin = (s: Service) => s.verification_status === "pending" && s.min_qty > 1;
const usable = (s: Service) => (unverifiedMin(s) ? { ...s, min_qty: 1 } : s);

export function Kalkulator({ outlet, services }: { outlet: Outlet; services: Service[] }) {
  const priced = services.filter((s) => s.price !== null);
  const first = (s: Service) => String(usable(s).min_qty);
  const [qty, setQty] = useState<Record<string, string>>(() => (priced[0] ? { [priced[0].slug]: first(priced[0]) } : {}));
  const [zoneId, setZoneId] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick);
    const every = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);
  const perDay = hoursPerDay(outlet.opening_hours, outlet.counts_closed_hours);
  const [method, setMethod] = useState<"antar_sendiri" | "antar_jemput">("antar_sendiri");
  const delivers = outlet.delivery_zones.length > 0 || !!outlet.service_area;
  const cheapest = priced.filter((s) => s.category === "kiloan").sort((a, b) => a.price! - b.price!)[0];
  const facts = [
    cheapest && ["Tarif", `${rupiah(cheapest.price!)} per ${cheapest.unit}`],
    outlet.address && ["Tempat", outlet.address],
    outlet.service_area && ["Antar-jemput", outlet.service_area],
  ].filter((f): f is string[] => !!f);
  const focusNota = () => {
    const input = document.querySelector<HTMLInputElement>("#nota input[inputmode]");
    (input ?? document.querySelector<HTMLElement>("#nota"))?.focus();
  };

  const zone = method === "antar_jemput" ? outlet.delivery_zones.find((z) => z.id === zoneId) : undefined;
  const needZone = method === "antar_jemput" && outlet.delivery_zones.length > 0 && !zone;
  const result = estimate(priced.filter((s) => s.slug in qty).map((s) => ({ service: usable(s), qty: parse(qty[s.slug]) })), zone?.fee);
  const done = now && result.hours !== null ? estimateDone(now, result.hours, outlet.opening_hours, outlet.counts_closed_hours) : null;
  const doneText = done ? waktu(done) : null;
  const message = result.total === null ? "" : orderMessage({
    brand: outlet.brand_name,
    lines: result.lines.map((l) => ({ name: l.service.name, qty: l.billed!, unit: l.service.unit, subtotal: l.subtotal! })),
    method, zone, total: result.total, done: doneText,
  });
  const set = (slug: string, v: string) => {
    setNow(new Date());
    setQty((q) => ({ ...q, [slug]: v }));
  };
  const step = (s: Service, d: number) => {
    const size = s.unit === "kg" ? 0.5 : 1;
    const raw = (parse(qty[s.slug]) || 0) + d * size;
    const clean = s.unit === "kg" ? Math.round(raw * 100) / 100 : Math.round(raw);
    set(s.slug, String(Math.min(50, Math.max(size, clean))));
  };

  return (
    <>
      <section className="mx-auto grid max-w-[1152px] gap-8 px-4 pt-6 pb-12 md:px-8 md:pb-16 lg:grid-cols-[7fr_5fr] lg:gap-12 xl:px-0 xl:pt-16 xl:pb-24">
        <div className="flex flex-col">
          <h1 className="max-w-[14ch] font-display text-[clamp(2rem,1.41rem+2.6vw,3.5rem)] leading-[1.1] font-semibold text-balance">{outlet.tagline ?? "Tahu biaya sebelum antar"}</h1>
          <p className="mt-4 max-w-[48ch] text-ink-2">Isi perkiraan berat di nota, lalu kirim ringkasannya lewat WA.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <button type="button" onClick={focusNota} className={`inline-flex min-h-11 items-center rounded-control bg-nila px-5 text-surface hover:bg-nila-hover ${press}`}>Isi nota</button>
            <Link href="/tracking" className="inline-flex min-h-11 items-center text-nila underline underline-offset-4 hover:text-nila-hover">Lacak pakaian</Link>
          </div>
          {facts.length > 0 && (
            <dl className="mt-auto hidden border-t border-line lg:block">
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
          {result.lines.length === 0 && <p className="mt-4 text-ink-2">{priced.length ? "Pilih layanan untuk mulai menghitung" : "Daftar layanan belum tersedia"}</p>}
          {result.lines.length === 0 && priced.length > 0 && <a href="#layanan" className="inline-flex min-h-11 items-center text-nila underline underline-offset-4 hover:text-nila-hover">Lihat daftar tarif</a>}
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
                  <button type="button" aria-label={`Hapus ${s.name}`} className={`ml-auto grid size-11 place-items-center rounded-control text-muted hover:bg-sunken ${press}`}
                    onClick={() => setQty((q) => Object.fromEntries(Object.entries(q).filter(([k]) => k !== s.slug)))}><X {...icon} /></button>
                </div>
                {billed === null && <p id={`${s.slug}-error`} className="mt-1 text-[.8125rem] text-danger">{s.unit === "kg" ? "Berat diisi 0,5 sampai 50 kg" : "Jumlah diisi 1 sampai 50"}</p>}
                {billed !== null && billed !== parse(qty[s.slug]) && <p className="mt-1 text-[.8125rem] text-muted">Diisi {qty[s.slug].replace(".", ",")} {s.unit}, dihitung {qtyLabel(billed, s.unit)}</p>}
              </li>
            ))}
          </ul>
          {delivers && (
            <fieldset className="border-b border-dashed border-line-strong py-4">
              <legend className="float-left mb-1 w-full font-medium">Pengambilan</legend>
              {([["antar_sendiri", "Antar sendiri ke tempat kami"], ["antar_jemput", "Antar-jemput"]] as const).map(([value, label]) => (
                <label key={value} className="flex min-h-11 clear-left items-center gap-3">
                  <input type="radio" name="metode" value={value} checked={method === value} onChange={() => { setNow(new Date()); setMethod(value); }} className="size-4 accent-nila" />{label}
                </label>
              ))}
              {method === "antar_jemput" && outlet.delivery_zones.length > 0 && (
                <select aria-label="Zona antar-jemput" value={zoneId} onChange={(e) => setZoneId(e.target.value)} className="mt-1 h-11 w-full rounded-control border border-line-strong bg-surface px-3 text-base">
                  <option value="">Pilih zona</option>
                  {outlet.delivery_zones.map((z) => <option key={z.id} value={z.id}>{z.name}, {rupiah(z.fee)}</option>)}
                </select>
              )}
              {method === "antar_jemput" && outlet.delivery_zones.length === 0 && <p className="text-[.8125rem] text-muted">{outlet.service_area}. Ongkir dikonfirmasi lewat WA.</p>}
            </fieldset>
          )}
          {zone && (
            <p className="flex justify-between gap-3 border-b border-dashed border-line-strong py-3"><span>Ongkir {zone.name}</span><span className="tabular">{rupiah(zone.fee)}</span></p>
          )}
          {result.total !== null && (
            <div className="pt-4">
              <p className="flex flex-wrap items-end justify-between gap-x-4" aria-live="polite"><span className="text-ink-2">Estimasi total</span><span className="tabular ml-auto text-[2rem] leading-[1.1] font-semibold">{rupiah(result.total)}</span></p>
              <p className="tabular mt-3 text-ink-2">{result.hours !== null && !now ? "Menghitung" : doneText ? `Bila ${method === "antar_jemput" ? "dijemput" : "diantar"} sekarang, selesai sekitar ${doneText.replace(/ WIB$/, "\u00a0WIB")}` : "Jam selesai dikonfirmasi lewat WA"}</p>
              <p className="mt-1 text-[.8125rem] text-muted">Berat akhir ditimbang saat pakaian diterima.</p>
            </div>
          )}
          {!outlet.whatsapp_number ? (
            <p className="mt-4 text-ink-2">Pemesanan belum aktif, menunggu nomor WA.</p>
          ) : result.total !== null && !needZone ? (
            <a href={waLink(outlet.whatsapp_number, message)} target="_blank" rel="noopener noreferrer" className={`mt-4 flex min-h-11 items-center justify-center rounded-control bg-nila text-surface hover:bg-nila-hover ${press}`}>Kirim nota lewat WA</a>
          ) : (
            <p className="mt-4 text-[.8125rem] text-muted">{needZone ? "Pilih zona dulu" : "Lengkapi nota untuk mengirimnya lewat WA"}</p>
          )}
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
                      <p className="text-[.8125rem] text-muted">per {s.unit}{s.verification_status === "verified" && s.min_qty > 1 && `, minimal ${qtyLabel(s.min_qty, s.unit)}`}{s.duration_hours !== null && `, ${durationLabel(s.duration_hours, perDay)}`}</p>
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
