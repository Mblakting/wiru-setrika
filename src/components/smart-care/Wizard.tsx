"use client";
import { useState } from "react";
import Link from "next/link";
import { careAdvice, conditions, fabrics, type Condition, type Fabric } from "@/lib/care-rules";
import { qtyLabel, rupiah, waktu } from "@/lib/format";
import { estimate, type Service } from "@/lib/pricing";
import { doneAt } from "@/lib/schedule";
import { waLink } from "@/lib/wa";

const next = "min-h-11 rounded-control bg-nila px-5 font-medium text-surface hover:bg-nila-hover disabled:opacity-50";
const back = "min-h-11 rounded-control border border-line-strong px-5 font-medium hover:bg-sunken";

function Choices<T extends string>({ legend, name, options, value, onChange }: { legend: string; name: string; options: readonly (readonly [T, string])[]; value: T | ""; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xl font-semibold">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map(([id, label]) => (
          <label key={id} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-control border border-line-strong bg-surface px-3 hover:border-nila has-checked:border-nila has-checked:bg-nila-soft">
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} className="size-4 accent-nila" />{label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Wizard({ service, work, whatsapp, brand }: { service: Service | null; work: { work_start: string; work_end: string }; whatsapp: string | null; brand: string }) {
  const [step, setStep] = useState(1);
  const [fabric, setFabric] = useState<Fabric | "">("");
  const [condition, setCondition] = useState<Condition | "">("");
  const [kg, setKg] = useState("3");
  const [finish, setFinish] = useState<string | null>(null);

  const qty = Number(kg.replace(",", "."));
  const result = service ? estimate([{ service, qty }]) : null;
  const advice = fabric && condition ? careAdvice(fabric, condition) : null;
  const label = (list: readonly (readonly [string, string])[], id: string) => list.find((x) => x[0] === id)?.[1].toLowerCase();

  const announcement = step === 4 && advice ? (advice.confirm ? "Saran: tanyakan dulu sebelum antar." : "Saran: bisa setrika kiloan.") : "";
  if (step === 4 && advice) {
    const ask = `Halo ${brand}, saya mau tanya: ${label(fabrics, fabric)}, kondisi ${label(conditions, condition)}, sekitar ${qtyLabel(qty, "kg")}. Bisa disetrika?`;
    return (
      <div className="lurik-top mt-8 rounded-b-card bg-surface p-4 shadow-nota md:p-6">
        <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
        <h2 className="font-display text-xl font-semibold">{advice.confirm ? "Tanyakan dulu sebelum antar" : "Bisa setrika kiloan"}</h2>
        <p className="mt-1 text-ink-2">{advice.reason}</p>
        <ul className="mt-4 list-disc pl-5">{advice.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="mt-2 text-[.8125rem] text-muted">Saran umum. Label perawatan pada pakaian tetap yang utama.</p>
        {result?.total != null ? (
          <p className="tabular mt-4 border-t border-dashed border-line-strong pt-4">Perkiraan {rupiah(result.total)}{finish ? `, selesai sekitar ${finish} bila diantar sekarang` : ""}</p>
        ) : <p className="mt-4 text-ink-2">Harga belum tersedia, tanyakan lewat WA.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {advice.confirm && whatsapp && <a href={waLink(whatsapp, ask)} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center ${next}`}>Tanya lewat WA</a>}
          {result?.total != null && <Link href={`/?kg=${qty}#nota`} className={`inline-flex items-center ${advice.confirm ? back : next}`}>Pakai di nota</Link>}
          <button type="button" className={back} onClick={() => setStep(1)}>Ulangi</button>
        </div>
      </div>
    );
  }

  const ready = step === 1 ? !!fabric : step === 2 ? !!condition : !service || result?.total != null;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    if (step === 3 && result?.hours != null) setFinish(waktu(doneAt(new Date(), result.hours, work) ?? new Date()));
    setStep(step + 1);
  };
  return (
    <form onSubmit={submit} className="mt-8">
      <p className="mb-4 text-muted">Langkah {step} dari 3</p>
      {step === 1 && <Choices legend="Jenis kainnya apa?" name="kain" options={fabrics} value={fabric} onChange={setFabric} />}
      {step === 2 && <Choices legend="Ada kondisi khusus?" name="kondisi" options={conditions} value={condition} onChange={setCondition} />}
      {step === 3 && (
        <label className="block">
          <span className="mb-3 block text-xl font-semibold">Perkiraan beratnya?</span>
          <span className="flex items-center gap-2"><input inputMode="decimal" value={kg} onChange={(e) => setKg(e.target.value)} className="tabular h-11 w-24 rounded-control border border-line-strong bg-surface px-3 text-base" />kg</span>
          {service && result?.total == null && <span className="mt-1 block text-[.8125rem] text-danger">Berat diisi 0,5 sampai 50 kg</span>}
        </label>
      )}
      <div className="mt-6 flex gap-2">
        {step > 1 && <button type="button" className={back} onClick={() => setStep(step - 1)}>Kembali</button>}
        <button type="submit" disabled={!ready} className={next}>Lanjut</button>
      </div>
    </form>
  );
}
