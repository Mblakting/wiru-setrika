import { Check, ClipboardCheck, Package, Shirt } from "lucide-react";
import { waktu } from "@/lib/format";

const stages = [
  ["diterima", "Diterima", ClipboardCheck, "border-st-diterima bg-st-diterima-bg text-st-diterima"],
  ["disetrika", "Disetrika", Shirt, "border-st-disetrika bg-st-disetrika-bg text-st-disetrika"],
  ["dikemas", "Dikemas", Package, "border-st-dikemas bg-st-dikemas-bg text-st-dikemas"],
  ["siap", "Siap diambil atau diantar", Check, "border-st-siap bg-st-siap-bg text-st-siap"],
] as const;
export type TrackStatus = (typeof stages)[number][0] | "dipesan" | "selesai";
type Times = Partial<Record<TrackStatus, string>>;

/** Label pakaian menggantung di satu tali. Tanpa status = penjelasan tahap. */
type Method = "antar_sendiri" | "antar_jemput";
const lastLabel: Record<Method, string> = { antar_sendiri: "Siap diambil", antar_jemput: "Siap diantar" };

export function Jemuran({ status, times = {}, method }: { status?: TrackStatus; times?: Times; method?: Method }) {
  const now = status === "selesai" ? stages.length : stages.findIndex(([id]) => id === status);
  return (
    <ol className="relative border-l border-line-strong md:grid md:grid-cols-4 md:border-t md:border-l-0">
      {stages.map(([id, label, Icon, tone], i) => {
        const current = i === now, done = i < now;
        const tag = current ? `border-2 ${tone}` : done ? "border-ink-2 bg-sunken text-ink" : status ? "border-dashed border-line-strong bg-surface text-muted" : "border-line-strong bg-surface";
        return (
          <li key={id} aria-current={current ? "step" : undefined} className="flex min-w-0 items-center py-2 md:flex-col md:px-3 md:py-0">
            {/* benang: panjang selang-seling agar tidak seragam */}
            <span aria-hidden className={`h-px w-5 shrink-0 bg-line-strong md:w-px ${i % 2 ? "md:h-10" : "md:h-5"}`} />
            <div className={`flex min-h-14 min-w-0 flex-1 items-center gap-2 rounded-t-[4px] rounded-b-card border px-2 py-3 sm:gap-3 sm:px-3 md:w-full md:max-w-44 md:flex-none md:flex-col md:pt-2 md:pb-4 md:text-center ${tag}`}>
              <span aria-hidden className="size-2.5 shrink-0 rounded-full border border-current bg-bg" />
              <Icon size={18} strokeWidth={1.5} aria-hidden className="shrink-0" />
              <p className={`min-w-0 break-words ${current ? "font-semibold" : ""}`}>{id === "siap" && method ? lastLabel[method] : label}{status && <span className="sr-only">{done ? ", selesai" : current ? ", sedang berjalan" : ", belum"}</span>}</p>
              {times[id] && <p className="tabular ml-auto shrink-0 text-right text-[.75rem] md:ml-0 md:text-center">{waktu(new Date(times[id]))}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function TaliJemuran({ code, status, times, method }: { code: string; status: TrackStatus; times: Times; method: Method }) {
  return (
    <section aria-label="Status pakaian" className="lurik-top rounded-b-card bg-surface p-4 shadow-nota md:p-6">
      <p className="tabular mb-6 text-xl font-semibold tracking-[.08em]">{code.slice(0, 4)} {code.slice(4)}</p>
      {status === "dipesan" && <p className="mb-4 text-ink-2">Menunggu pakaian kami terima</p>}
      {status === "selesai" && <p className="mb-4 text-ink-2">Sudah diambil</p>}
      <Jemuran status={status} times={times} method={method} />
    </section>
  );
}
