import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  AlertCircle,
  Check,
  CheckCheck,
  ClipboardCheck,
  ClipboardList,
  Inbox,
  LogOut,
  MessageCircle,
  Package,
  Shirt,
  Truck,
  X,
} from "lucide-react";
import { kmLabel, qtyLabel, rupiah, waktu } from "@/lib/format";
import { pickupState } from "@/lib/pickup";
import { requireStaff } from "@/lib/supabase/server";
import { flow, statusLabel, type Status } from "@/lib/timeline";
import { statusUpdateMessage, waLink } from "@/lib/wa";
import { setStatus, signOut } from "./actions";
import { SubmitButton } from "./SubmitButton";

export const metadata: Metadata = { title: "Pesanan", robots: { index: false } };

type Row = {
  id: string; booking_code: string; customer_name: string; customer_wa: string; delivery_method: string; pickup_address: string | null; pickup_at: string | null;
  estimated_distance_km: number | null; delivery_fee: number | null; items: { name: string; qty: number; unit: string }[];
  estimated_total: number; estimated_done: string; notes: string | null; status: Status;
};

const statusMeta: Record<Status, { cls: string; Icon: typeof ClipboardList }> = {
  dipesan: { cls: "bg-st-dipesan-bg text-st-dipesan", Icon: ClipboardList },
  diterima: { cls: "bg-st-diterima-bg text-st-diterima", Icon: ClipboardCheck },
  disetrika: { cls: "bg-st-disetrika-bg text-st-disetrika", Icon: Shirt },
  dikemas: { cls: "bg-st-dikemas-bg text-st-dikemas", Icon: Package },
  siap: { cls: "bg-st-siap-bg text-st-siap", Icon: Check },
  selesai: { cls: "bg-st-selesai-bg text-st-selesai", Icon: CheckCheck },
  dibatalkan: { cls: "bg-st-dibatalkan-bg text-st-dibatalkan", Icon: X },
};

const secondary = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 text-[13.5px] font-semibold text-ink transition-colors hover:border-ink-2 hover:bg-sunken";
const primary = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-nila px-5 text-[13.5px] font-semibold text-surface transition-colors hover:bg-nila-hover";

function Move({ row, to, label, className, filter }: { row: Row; to: Status; label: string; className: string; filter: Status | null }) {
  return (
    <form action={setStatus}>
      <input type="hidden" name="id" value={row.id} />
      <input type="hidden" name="from" value={row.status} />
      <input type="hidden" name="to" value={to} />
      <input type="hidden" name="filter" value={filter ?? ""} />
      <SubmitButton className={className}>{label}</SubmitButton>
    </form>
  );
}

export default async function Mitra({ searchParams }: { searchParams: Promise<{ status?: string; gagal?: string }> }) {
  const db = await requireStaff();
  const { status, gagal } = await searchParams;
  const filter = status && status in statusLabel ? (status as Status) : null;
  let query = db.from("bookings").select("*").order("created_at", { ascending: false }).limit(100);
  query = filter ? query.eq("status", filter) : query.not("status", "in", "(selesai,dibatalkan)");
  const { data, error } = await query;
  const rows = (data ?? []) as Row[];
  const renderedAt = new Date();

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-30 border-b border-line bg-surface shadow-header">
        <div className="mx-auto flex h-16 max-w-[1152px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link href="/" aria-label="Beranda Wiru Setrika" className="inline-flex shrink-0 items-center gap-2">
              <Image src="/icon.svg" alt="" width={32} height={32} unoptimized className="size-8 rounded-lg" />
            </Link>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-lg font-bold text-ink">Panel Mitra</p>
              <p className="hidden text-[12px] text-muted sm:block">Kelola status pesanan</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link href="/" className="hidden min-h-10 items-center rounded-full px-3 text-[13px] font-semibold text-ink-2 hover:bg-sunken hover:text-ink sm:inline-flex">
              Lihat situs
            </Link>
            <form action={signOut}>
              <button type="submit" className={secondary}>
                <LogOut aria-hidden size={15} strokeWidth={1.75} />
                <span>Keluar</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1152px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Pesanan</h1>
            <p className="mt-1 text-[14px] text-ink-2">
              Geser status satu tahap per langkah. Setiap perubahan dicatat otomatis.
            </p>
          </div>
          {!error && (
            <p className="tabular rounded-full border border-line bg-surface px-3.5 py-1 text-[13px] text-muted">
              <strong className="font-bold text-ink">{rows.length}</strong> pesanan
            </p>
          )}
        </div>

        <nav aria-label="Filter status" className="mt-5 flex flex-wrap gap-2">
          {[null, ...(Object.keys(statusLabel) as Status[])].map((s) => (
            <Link
              key={s ?? "aktif"}
              href={s ? `/mitra?status=${s}` : "/mitra"}
              aria-current={filter === s ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-[13px] font-semibold text-ink-2 transition-colors hover:border-nila hover:text-nila aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-surface"
            >
              {s ? statusLabel[s] : "Aktif"}
            </Link>
          ))}
        </nav>

        {gagal && (
          <p role="alert" className="mt-5 flex items-center gap-2 rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-[14px] font-medium text-danger">
            <AlertCircle size={18} strokeWidth={1.75} aria-hidden className="shrink-0" />
            <span>Status gagal diubah. Muat ulang lalu coba lagi.</span>
          </p>
        )}
        {error && (
          <p role="alert" className="mt-5 flex items-center gap-2 rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-[14px] font-medium text-danger">
            <AlertCircle size={18} strokeWidth={1.75} aria-hidden className="shrink-0" />
            <span>Daftar pesanan gagal dimuat.</span>
          </p>
        )}

        {!error && rows.length === 0 && (
          <div className="mt-6 rounded-card border border-dashed border-line-strong bg-surface p-10 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-sunken text-muted">
              <Inbox size={22} strokeWidth={1.75} aria-hidden />
            </span>
            <p className="mt-3 text-[15px] font-medium text-ink-2">Belum ada pesanan dengan status ini.</p>
          </div>
        )}

        <ul className="mt-6 grid gap-3">
          {rows.map((r) => {
            const i = (flow as readonly string[]).indexOf(r.status);
            const next = i >= 0 ? flow[i + 1] : undefined;
            const prev = i > 0 ? flow[i - 1] : undefined;
            const meta = statusMeta[r.status];
            const BadgeIcon = meta.Icon;
            const pickup = pickupState(r.pickup_at, renderedAt);
            const pickupUrgency = r.status === "selesai" || r.status === "dibatalkan" ? null : pickup.urgency;
            return (
              <li
                key={r.id}
                data-kode={r.booking_code}
                className="rounded-card border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong/60 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="tabular text-[13px] font-bold tracking-[.08em] text-nila">
                      {r.booking_code.slice(0, 4)} {r.booking_code.slice(4)}
                    </p>
                    <p className="mt-0.5 text-[17px] font-bold text-ink">{r.customer_name}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-semibold ${meta.cls}`}>
                    <BadgeIcon size={14} strokeWidth={2} aria-hidden />
                    {statusLabel[r.status]}
                  </span>
                </div>

                <div className="mt-3 space-y-1 border-t border-line pt-3 text-[14px]">
                  <p className="tabular font-medium text-ink">
                    {r.items.map((x) => `${x.name} ${qtyLabel(x.qty, x.unit)}`).join(", ")} ·{" "}
                    <span className="font-bold">{rupiah(r.estimated_total)}</span>
                  </p>
                  <p className="tabular text-[13px] text-muted">
                    Estimasi selesai {waktu(new Date(r.estimated_done))}
                  </p>
                  {r.delivery_method === "antar_jemput" && (
                    <p className="tabular flex flex-wrap items-start gap-1.5 text-[13px] text-ink-2">
                      <Truck size={14} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0 text-nila" />
                      <span>
                        Jemput {pickup.date ? waktu(pickup.date) : "jadwal belum tersedia"}, {r.pickup_address ?? "alamat belum tersedia"}{r.estimated_distance_km !== null ? `, sekitar ${kmLabel(r.estimated_distance_km)}` : ""}, ongkir{" "}
                        {r.delivery_fee === null ? "belum dikonfirmasi" : rupiah(r.delivery_fee)}
                      </span>
                      {pickupUrgency && (
                        <span className={`inline-flex min-h-6 shrink-0 items-center rounded-full px-2.5 text-[11.5px] font-semibold ${pickupUrgency === "overdue" ? "bg-danger-soft text-danger" : "bg-nila-tint text-nila"}`}>
                          {pickupUrgency === "overdue" ? "Terlewat" : "Jemputan hari ini"}
                        </span>
                      )}
                    </p>
                  )}
                  {r.notes && (
                    <p className="rounded-lg bg-sunken px-3 py-1.5 text-[13px] text-ink-2">
                      Catatan: {r.notes}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  {next && (
                    <Move
                      filter={filter}
                      row={r}
                      to={next}
                      label={`Tandai ${statusLabel[next].toLowerCase()}`}
                      className={primary}
                    />
                  )}
                  {prev && (
                    <Move
                      filter={filter}
                      row={r}
                      to={prev}
                      label="Kembalikan"
                      className={secondary}
                    />
                  )}
                  <a
                    href={waLink(
                      r.customer_wa,
                      statusUpdateMessage({
                        brand: "Wiru Setrika",
                        customerName: r.customer_name,
                        bookingCode: r.booking_code,
                        status: r.status,
                        method: r.delivery_method === "antar_jemput" ? "antar_jemput" : "antar_sendiri",
                      }),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondary}
                  >
                    <MessageCircle size={15} strokeWidth={1.75} aria-hidden />
                    <span>Chat WA</span>
                  </a>
                  {(r.status === "dipesan" || r.status === "diterima") && (
                    <details className="sm:ml-auto">
                      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full px-3 text-[13.5px] font-semibold text-danger hover:bg-danger-soft [&::-webkit-details-marker]:hidden">
                        <X size={14} strokeWidth={1.75} aria-hidden />
                        <span>Batalkan</span>
                      </summary>
                      <div className="mt-2">
                        <Move
                          filter={filter}
                          row={r}
                          to="dibatalkan"
                          label="Ya, batalkan pesanan ini"
                          className="min-h-11 rounded-full border border-danger bg-surface px-4 text-[13px] font-semibold text-danger hover:bg-danger-soft"
                        />
                      </div>
                    </details>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
