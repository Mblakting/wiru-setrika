"use client";
import { useEffect, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { estimate, type Service } from "@/lib/pricing";
import { estimateDone, isAlwaysOpen } from "@/lib/schedule";
import { qtyLabel, rupiah, waktu } from "@/lib/format";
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
  const hoursLabel = isAlwaysOpen(outlet.opening_hours) || outlet.counts_closed_hours ? "jam" : "jam kerja";

  const zone = outlet.delivery_zones.find((z) => z.id === zoneId);
  const result = estimate(priced.filter((s) => s.slug in qty).map((s) => ({ service: usable(s), qty: parse(qty[s.slug]) })), zone?.fee);
  const done = now && result.hours !== null ? estimateDone(now, result.hours, outlet.opening_hours, outlet.counts_closed_hours) : null;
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
        <div>
          <h1 className="font-display text-[clamp(2rem,1.41rem+2.6vw,3.5rem)] leading-[1.1] font-semibold text-balance"><span className="sm:block">Tahu biaya dan jam </span><span className="sm:block">selesai sebelum antar</span></h1>
          <p className="mt-4 max-w-[48ch] text-ink-2">Isi cucianmu di nota, harga dan jam selesainya langsung tertulis.</p>
          <a href="#nota" className={`mt-6 inline-flex min-h-11 items-center rounded-control bg-nila px-5 font-medium text-surface hover:bg-nila-hover ${press}`}>Hitung estimasi</a>
        </div>

        <div id="nota" className="lurik-top self-start rounded-b-card bg-surface p-4 shadow-nota md:p-6">
          <div className="flex items-end justify-between gap-4 border-b border-dashed border-line-strong pb-3">
            <div><p className="text-[.8125rem] text-muted">{outlet.brand_name}</p><h2 className="font-display text-xl font-semibold">Nota estimasi</h2></div>
            {now && <p className="tabular text-[.8125rem] text-muted">{waktu(now).split(", ").slice(0, 2).join(", ")}</p>}
          </div>
          {result.lines.length === 0 && <p className="mt-4 text-ink-2">{priced.length ? "Pilih layanan untuk mulai menghitung" : "Daftar layanan belum divalidasi pemilik"}</p>}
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
                {priced.some((p) => p.slug === s.slug && unverifiedMin(p)) && <p className="mt-1 text-[.8125rem] text-muted">Minimal belum divalidasi</p>}
                {billed === null && <p id={`${s.slug}-error`} className="mt-1 text-[.8125rem] text-danger">{s.unit === "kg" ? "Berat diisi 0,5 sampai 50 kg" : "Jumlah diisi 1 sampai 50"}</p>}
                {billed !== null && billed !== parse(qty[s.slug]) && <p className="mt-1 text-[.8125rem] text-muted">Diisi {qty[s.slug].replace(".", ",")} {s.unit}, dihitung {qtyLabel(billed, s.unit)}</p>}
              </li>
            ))}
          </ul>
          {outlet.delivery_zones.length > 0 && (
            <div className="border-b border-dashed border-line-strong py-4">
              <label htmlFor="zona" className="font-medium">Pengambilan</label>
              <select id="zona" value={zoneId} onChange={(e) => { setNow(new Date()); setZoneId(e.target.value); }} className="mt-1 h-11 w-full rounded-control border border-line-strong bg-surface px-3 text-base">
                <option value="">Antar sendiri ke outlet</option>
                {outlet.delivery_zones.map((z) => <option key={z.id} value={z.id}>Antar-jemput {z.name}, {rupiah(z.fee)}</option>)}
              </select>
            </div>
          )}
          {zone && (
            <p className="flex justify-between gap-3 border-b border-dashed border-line-strong py-3"><span>Ongkir {zone.name}</span><span className="tabular">{rupiah(zone.fee)}</span></p>
          )}
          {result.total !== null && (
            <div className="pt-4" aria-live="polite">
              <p className="flex flex-wrap items-end justify-between gap-x-4"><span className="text-ink-2">Estimasi total</span><span className="tabular ml-auto text-[2rem] leading-[1.1] font-semibold">{rupiah(result.total)}</span></p>
              <p className="tabular mt-3 text-ink-2">{result.hours !== null && !now ? "Menghitung" : done ? `Bila ${zone ? "dijemput" : "diantar"} sekarang, selesai sekitar ${waktu(done).replace(/ WIB$/, "\u00a0WIB")}` : "Jam selesai belum ditentukan"}</p>
              <p className="mt-1 text-[.8125rem] text-muted">Berat akhir ditimbang di outlet.</p>
            </div>
          )}
          {outlet.whatsapp_number && (
            <a href={`https://wa.me/${outlet.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className={`mt-4 flex min-h-11 items-center justify-center rounded-control border border-line-strong font-medium hover:bg-sunken ${press}`}>Tanya lewat WA</a>
          )}
        </div>
      </section>

      <section id="layanan" className="bg-sunken py-12 md:py-16 xl:py-24">
        <div className="mx-auto max-w-[1152px] px-4 md:px-8 xl:px-0">
          <h2 className="font-display text-[clamp(1.5rem,1.3rem+.87vw,2rem)] leading-tight font-semibold">Daftar tarif</h2>
          {services.length === 0 && <p className="mt-4">Daftar layanan belum divalidasi pemilik</p>}
          {categories.filter(([c]) => services.some((s) => s.category === c)).map(([c, label]) => (
            <div key={c} className="mt-8 grid gap-2 lg:grid-cols-[1fr_3fr]">
              <h3 className="text-xl font-semibold">{label}</h3>
              <ul className="border-t border-line">
                {services.filter((s) => s.category === c).map((s) => (
                  <li key={s.slug} className={`grid items-center gap-x-3 border-b border-line py-3 ${s.price === null ? "grid-cols-[1fr_minmax(0,9rem)]" : "grid-cols-[1fr_auto_4rem]"}`}>
                    <div>
                      <p className="font-medium">{s.name}</p>
                      <p className="text-[.8125rem] text-muted">per {s.unit}{s.verification_status === "verified" && `, minimal ${qtyLabel(s.min_qty, s.unit)}`}{s.duration_hours !== null && `, ${s.duration_hours} ${hoursLabel}`}</p>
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
