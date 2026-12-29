"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, ArrowRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { careAdvice, careCode, conditions, fabrics, type Condition, type Fabric } from "@/lib/care-rules";
import { estimateTimeLabel, qtyLabel, rupiah } from "@/lib/format";
import { estimate, type Service } from "@/lib/pricing";
import { doneAt } from "@/lib/schedule";
import { waLink } from "@/lib/wa";

const primaryBtn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-nila px-6 text-[14px] font-semibold text-surface transition-[background-color,scale] duration-120 ease-out-soft hover:bg-nila-hover active:scale-[.98] disabled:opacity-50";
const secondaryBtn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-5 text-[14px] font-semibold text-ink transition-[background-color,border-color,scale] duration-120 ease-out-soft hover:border-ink-2 hover:bg-sunken active:scale-[.98]";

function Choices<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  onHeadingRef,
}: {
  legend: string;
  name: string;
  options: readonly (readonly [T, string])[];
  value: T | "";
  onChange: (v: T) => void;
  onHeadingRef: (element: HTMLLegendElement | null) => void;
}) {
  return (
    <fieldset>
      <legend ref={onHeadingRef} tabIndex={-1} className="mb-4 font-display text-2xl font-bold tracking-tight text-ink">{legend}</legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map(([id, label]) => {
          const selected = value === id;
          return (
            <label
              key={id}
              className={`flex min-h-15 cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-[15px] font-medium transition-colors duration-120 ease-out-soft ${
                selected
                  ? "border-nila bg-nila-tint text-ink"
                  : "border-line bg-surface text-ink-2 hover:border-nila/60 hover:bg-sunken"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={id}
                checked={selected}
                onChange={() => onChange(id)}
                className="sr-only"
              />
              <span className={selected ? "font-semibold text-ink" : ""}>{label}</span>
              <span
                aria-hidden
                className={`grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                  selected ? "border-nila bg-nila text-surface" : "border-line-strong bg-surface"
                }`}
              >
                {selected && <Check size={12} strokeWidth={3} />}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

const stepTitles = ["Jenis kain", "Kondisi", "Perkiraan berat"] as const;

export function Wizard({
  service,
  work,
  whatsapp,
  brand,
}: {
  service: Service | null;
  work: { work_start: string; work_end: string };
  whatsapp: string | null;
  brand: string;
}) {
  const [step, setStep] = useState(1);
  const [fabric, setFabric] = useState<Fabric | "">("");
  const [condition, setCondition] = useState<Condition | "">("");
  const [kg, setKg] = useState("3");
  const [finish, setFinish] = useState<string | null>(null);
  const stepHeading = useRef<HTMLElement | null>(null);
  useEffect(() => { stepHeading.current?.focus(); }, [step]);

  const qty = Number(kg.replace(",", "."));
  const result = service ? estimate([{ service, qty }]) : null;
  const advice = fabric && condition ? careAdvice(fabric, condition) : null;
  const careToken = fabric && condition ? careCode(fabric, condition) : null;
  const label = (list: readonly (readonly [string, string])[], id: string) => list.find((x) => x[0] === id)?.[1].toLowerCase();

  const announcement = step === 4 && advice ? (advice.confirm ? "Saran: tanyakan dulu sebelum antar." : "Panduan bahan dan tips tersedia.") : "";
  if (step === 4 && advice) {
    const ask = `Halo ${brand}, saya mau tanya: ${label(fabrics, fabric)}, kondisi ${label(conditions, condition)}, sekitar ${qtyLabel(qty, "kg")}. Bisa disetrika?`;
    return (
      <div className="lurik-top rounded-b-card border border-t-0 border-line bg-surface p-5 shadow-nota md:p-8">
        <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[13px] font-semibold ${
            advice.confirm ? "bg-st-dikemas-bg text-st-dikemas" : "bg-st-siap-bg text-st-siap"
          }`}
        >
          {advice.confirm ? <AlertTriangle size={14} strokeWidth={2} aria-hidden /> : <Check size={14} strokeWidth={2.5} aria-hidden />}
          {advice.confirm ? "Perlu konfirmasi dulu" : "Saran umum"}
        </span>

        <h2 ref={(element) => { stepHeading.current = element; }} tabIndex={-1} className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
          {advice.confirm ? "Tanyakan dulu sebelum antar" : "Bisa setrika kiloan"}
        </h2>
        <p className="mt-1.5 text-[15px] text-ink-2">{advice.reason}</p>

        <ul className="mt-5 space-y-2.5 rounded-xl bg-sunken p-4">
          {advice.tips.map((t) => (
            <li key={t} className="flex items-start gap-2.5 text-[14.5px] text-ink">
              <Check size={16} strokeWidth={2.25} aria-hidden className="mt-0.5 shrink-0 text-nila" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13px] text-muted">
          Saran umum berbasis aturan. Label perawatan pada pakaian tetap menjadi acuan utama.
        </p>

        <div className="mt-5 border-t border-dashed border-line-strong/70 pt-5">
          {result?.total != null ? (
            <p className="tabular text-[15px] text-ink-2">
              Perkiraan biaya <strong className="font-bold text-ink">{rupiah(result.total)}</strong>
              {finish ? `, selesai ${finish} bila diantar sekarang` : ""}
            </p>
          ) : (
            <p className="text-[15px] text-ink-2">Harga belum tersedia, tanyakan lewat WA.</p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {advice.confirm && whatsapp && (
            <a href={waLink(whatsapp, ask)} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
              <MessageCircle size={16} strokeWidth={1.75} aria-hidden />
              <span>Tanyakan pemilik via WA</span>
            </a>
          )}
          {!advice.confirm && result?.total != null && careToken && (
            <Link href={`/?kg=${encodeURIComponent(String(Math.round(qty * 10) / 10))}&care=${encodeURIComponent(careToken)}#nota`} className={primaryBtn}>
              <span>Pakai di nota</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden />
            </Link>
          )}
          <button type="button" className={secondaryBtn} onClick={() => setStep(1)}>
            <RotateCcw size={15} strokeWidth={1.75} aria-hidden />
            <span>Ulangi</span>
          </button>
        </div>
      </div>
    );
  }

  const ready = step === 1 ? !!fabric : step === 2 ? !!condition : !service || result?.total != null;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    if (step === 3 && result?.hours != null) {
      const now = new Date();
      const done = doneAt(now, result.hours, work);
      setFinish(done ? estimateTimeLabel(now, done).replace(/^Kira-kira\s+/i, "") : null);
    }
    setStep(step + 1);
  };

  return (
    <form onSubmit={submit} className="rounded-stage border border-line bg-surface p-5 shadow-card md:p-8">
      {/* Indikator progres 3 langkah */}
      <div className="mb-7">
        <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-muted">
          <span>Langkah {step} dari 3</span>
          <span className="font-semibold text-nila">{stepTitles[step - 1]}</span>
        </div>
        <div className="grid grid-cols-3 gap-2" aria-hidden>
          {[1, 2, 3].map((n) => (
            <div key={n} className={`h-1.5 rounded-full transition-colors duration-180 ${n <= step ? "bg-nila" : "bg-line"}`} />
          ))}
        </div>
      </div>

      {step === 1 && <Choices legend="Jenis kainnya apa?" name="kain" options={fabrics} value={fabric} onChange={setFabric} onHeadingRef={(element) => { stepHeading.current = element; }} />}
      {step === 2 && <Choices legend="Ada kondisi khusus?" name="kondisi" options={conditions} value={condition} onChange={setCondition} onHeadingRef={(element) => { stepHeading.current = element; }} />}
      {step === 3 && (
        <label className="block">
          <span ref={(element) => { stepHeading.current = element; }} tabIndex={-1} className="mb-3 block font-display text-2xl font-bold tracking-tight text-ink">Perkiraan beratnya?</span>
          <span className="flex items-center gap-3">
            <input
              inputMode="decimal"
              value={kg}
              onChange={(e) => setKg(e.target.value)}
              className="tabular h-12 w-28 rounded-full border border-line-strong bg-surface px-4 text-center text-base font-bold text-ink"
            />
            <span className="text-[15px] font-medium text-muted">kg</span>
          </span>
          {service && result?.total == null && (
            <span className="mt-2 block text-[13px] font-medium text-danger">Berat diisi 0,5 sampai 50 kg</span>
          )}
        </label>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        {step > 1 ? (
          <button type="button" className={secondaryBtn} onClick={() => setStep(step - 1)}>
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
            <span>Kembali</span>
          </button>
        ) : (
          <span />
        )}
        <button type="submit" disabled={!ready} className={primaryBtn}>
          <span>{step === 3 ? "Lihat saran" : "Lanjut"}</span>
          <ArrowRight size={16} strokeWidth={2} aria-hidden />
        </button>
      </div>
    </form>
  );
}
