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
type Method = "antar_sendiri" | "antar_jemput";
const lastLabel: Record<Method, string> = { antar_sendiri: "Siap diambil", antar_jemput: "Siap diantar" };

/** Label pakaian menggantung pada rel logam horizontal di desktop dan rel vertikal di mobile. */
export function Jemuran({ status, times = {}, method }: { status?: TrackStatus; times?: Times; method?: Method }) {
  const now = status === "selesai" ? stages.length : stages.findIndex(([id]) => id === status);

  return (
    <div className="rounded-stage border border-line bg-sunken px-4 py-6 sm:px-6 md:px-8 md:py-8">
      <div className="relative">
        {/* Rel horizontal logam pada desktop, terinspirasi showcase rail pakaian IRIS */}
        <div aria-hidden className="rail-bar hidden h-2.5 w-full rounded-full md:block">
          <div className="flex h-full items-center justify-between px-1">
            <span className="size-1.5 rounded-full bg-ink-2/50" />
            <span className="size-1.5 rounded-full bg-ink-2/50" />
          </div>
        </div>

        <ol className="relative border-l-2 border-line-strong/60 md:grid md:grid-cols-4 md:gap-4 md:border-l-0">
          {stages.map(([id, label, Icon, tone], i) => {
            const current = i === now;
            const done = i < now;
            const tag = current
              ? `border-2 shadow-card ${tone}`
              : done
                ? "border border-ink-2/40 bg-surface text-ink shadow-card"
                : status
                  ? "border border-dashed border-line-strong bg-surface/80 text-muted"
                  : "border border-line bg-surface text-ink shadow-card";

            return (
              <li
                key={id}
                aria-current={current ? "step" : undefined}
                className="flex min-w-0 items-center py-2 md:flex-col md:py-0"
              >
                {/* Kawat penggantung: panjang selang-seling agar berirama */}
                <span
                  aria-hidden
                  className={`h-[2px] w-5 shrink-0 bg-line-strong/70 md:w-[2px] ${i % 2 ? "md:h-9" : "md:h-5"}`}
                />
                <div
                  className={`relative flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-xl px-3.5 py-3 transition-[border-color,background-color] duration-180 ease-out-soft md:w-full md:max-w-[196px] md:flex-none md:flex-col md:gap-2.5 md:rounded-2xl md:px-4 md:pb-5 md:pt-3.5 md:text-center ${tag}`}
                >
                  {/* Lubang kaitan label */}
                  <span
                    aria-hidden
                    className="hidden size-3 shrink-0 rounded-full border-2 border-current/40 bg-sunken md:block"
                  />
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full ${
                      current
                        ? "bg-surface/80"
                        : done
                          ? "bg-sunken text-nila"
                          : "bg-sunken text-ink-2"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1 md:flex-none">
                    <p className={`text-[14px] leading-snug break-words ${current ? "font-bold" : "font-semibold"}`}>
                      {id === "siap" && method ? lastLabel[method] : label}
                      {status && (
                        <span className="sr-only">
                          {done ? ", selesai" : current ? ", sedang berjalan" : ", belum"}
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 hidden text-[11px] font-medium opacity-75 md:block">
                      {status
                        ? done
                          ? "Selesai"
                          : current
                            ? "Sedang berlangsung"
                            : "Menunggu"
                        : `Tahap ${i + 1}`}
                    </p>
                  </div>
                  {times[id] && (
                    <p className="tabular ml-auto shrink-0 rounded-full bg-surface/80 px-2.5 py-0.5 text-right text-[11px] font-medium text-ink-2 md:ml-0 md:text-center">
                      {waktu(new Date(times[id]))}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function TaliJemuran({ code, status, times, method }: { code: string; status: TrackStatus; times: Times; method: Method }) {
  return (
    <section aria-label="Status pakaian" className="lurik-top rounded-b-card border border-t-0 border-line bg-surface p-5 shadow-nota md:p-7">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-dashed border-line-strong/70 pb-4">
        <div>
          <p className="text-[12px] font-semibold text-muted">Kode booking</p>
          <p className="tabular mt-0.5 text-2xl font-bold tracking-[.08em] text-ink">
            {code.slice(0, 4)} {code.slice(4)}
          </p>
        </div>
        {status === "dipesan" && (
          <span className="inline-flex items-center rounded-full bg-st-dipesan-bg px-3.5 py-1 text-[13px] font-semibold text-st-dipesan">
            Menunggu pakaian kami terima
          </span>
        )}
        {status === "selesai" && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-st-selesai-bg px-3.5 py-1 text-[13px] font-semibold text-st-selesai">
            <Check size={14} strokeWidth={2} aria-hidden />
            Sudah diambil
          </span>
        )}
      </div>
      <Jemuran status={status} times={times} method={method} />
    </section>
  );
}
