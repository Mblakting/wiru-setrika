import { Check, PackageCheck, Shirt, WashingMachine, Wind } from "lucide-react";
import { waktu } from "@/lib/format";

const stages = [
  ["diterima", "Diterima", PackageCheck, "border-st-diterima bg-st-diterima-bg text-st-diterima"],
  ["dicuci", "Dicuci", WashingMachine, "border-st-dicuci bg-st-dicuci-bg text-st-dicuci"],
  ["dikeringkan", "Dikeringkan", Wind, "border-st-dikeringkan bg-st-dikeringkan-bg text-st-dikeringkan"],
  ["setrika_kemas", "Setrika dan Kemas", Shirt, "border-st-setrika bg-st-setrika-bg text-st-setrika"],
  ["siap", "Siap Diambil/Diantar", Check, "border-st-siap bg-st-siap-bg text-st-siap"],
] as const;
export type TrackStatus = (typeof stages)[number][0] | "dipesan" | "selesai";
type Times = Partial<Record<TrackStatus, string>>;

/** Tali dengan 5 jepitan. Tanpa status = penjelasan tahap. */
export function Jemuran({ status, times = {} }: { status?: TrackStatus; times?: Times }) {
  const now = status === "selesai" ? stages.length : stages.findIndex(([id]) => id === status);
  return (
    <ol className="md:grid md:grid-cols-5">
      {stages.map(([id, label, Icon, tone], i) => {
        const current = i === now, done = i < now;
        const tag = current ? `border-2 py-4 transition-[scale] duration-240 ease-out-soft starting:scale-90 md:pt-6 md:pb-8 ${tone}` : done ? "border-ink-2 bg-sunken text-ink"
          : status ? "border-dashed border-line-strong text-muted" : "border-line-strong bg-surface";
        return (
          <li key={id} aria-current={current ? "step" : undefined} className="relative flex items-center py-2 md:flex-col md:items-stretch md:px-1 md:py-0">
            <span aria-hidden className="absolute inset-y-0 left-4 border-l-2 border-line-strong md:inset-x-0 md:top-4 md:bottom-auto md:border-t-2 md:border-l-0" />
            <span aria-hidden className={`relative flex h-3 w-8 shrink-0 flex-col gap-px md:h-8 md:w-3 md:flex-row md:self-center ${current ? "text-ink" : done ? "text-ink-2" : "text-line-strong"}`}>
              <span className="flex-1 rounded-[2px] bg-current" /><span className="flex-1 rounded-[2px] bg-current" />
            </span>
            <div className={`ml-3 flex flex-1 items-center gap-2 rounded-control border px-3 py-3 md:mt-1 md:ml-0 md:flex-none md:flex-col md:px-1 md:text-center ${tag}`}>
              <Icon size={18} strokeWidth={1.5} aria-hidden />
              <p className={current ? "font-semibold" : ""}>{label.split("/").map((part, n) => <span key={part}>{n > 0 && <>/<wbr /></>}{part}</span>)}{status && <span className="sr-only">{done ? ", selesai" : current ? ", sedang berjalan" : ", belum"}</span>}</p>
              {times[id] && <p className="tabular ml-auto text-right text-[.8125rem] md:ml-0 md:text-center">{waktu(new Date(times[id])).split(/, (?=\d\d\.)/).map((t) => <span key={t} className="block whitespace-nowrap">{t}</span>)}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function TaliJemuran({ code, status, times }: { code: string; status: TrackStatus; times: Times }) {
  return (
    <section aria-label="Status cucian" className="lurik-top rounded-b-card bg-surface p-4 shadow-nota md:p-6">
      <p className="tabular mb-6 text-xl font-semibold tracking-[.08em]">{code.slice(0, 4)} {code.slice(4)}</p>
      {status === "dipesan" && <p className="mb-4 text-ink-2">Menunggu cucian diterima outlet</p>}
      {status === "selesai" && <p className="mb-4 text-ink-2">Sudah diambil</p>}
      <Jemuran status={status} times={times} />
    </section>
  );
}
