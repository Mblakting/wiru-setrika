import type { Metadata } from "next";
import Link from "next/link";
import { qtyLabel, rupiah, waktu } from "@/lib/format";
import { requireStaff } from "@/lib/supabase/server";
import { flow, statusLabel, type Status } from "@/lib/timeline";
import { waLink } from "@/lib/wa";
import { setStatus, signOut } from "./actions";
import { SubmitButton } from "./SubmitButton";

export const metadata: Metadata = { title: "Pesanan", robots: { index: false } };

type Row = {
  id: string; booking_code: string; customer_name: string; customer_wa: string; delivery_method: string; pickup_address: string | null; pickup_at: string | null;
  estimated_distance_km: number | null; delivery_fee: number | null; items: { name: string; qty: number; unit: string }[];
  estimated_total: number; estimated_done: string; notes: string | null; status: Status;
};

const badge: Record<Status, string> = {
  dipesan: "bg-st-dipesan-bg text-st-dipesan", diterima: "bg-st-diterima-bg text-st-diterima", disetrika: "bg-st-disetrika-bg text-st-disetrika",
  dikemas: "bg-st-dikemas-bg text-st-dikemas", siap: "bg-st-siap-bg text-st-siap", selesai: "bg-st-selesai-bg text-st-selesai", dibatalkan: "bg-st-dibatalkan-bg text-st-dibatalkan",
};
const secondary = "inline-flex min-h-11 items-center rounded-control border border-line-strong px-4 font-medium hover:bg-sunken";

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

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-semibold">Pesanan</h1>
        <form action={signOut}><button type="submit" className={secondary}>Keluar</button></form>
      </div>
      <nav aria-label="Filter status" className="mt-4 flex flex-wrap gap-2">
        {[null, ...(Object.keys(statusLabel) as Status[])].map((s) => (
          <Link key={s ?? "aktif"} href={s ? `/mitra?status=${s}` : "/mitra"} aria-current={filter === s ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-control border border-line-strong px-3 aria-[current=page]:border-nila aria-[current=page]:bg-nila-soft aria-[current=page]:text-nila">
            {s ? statusLabel[s] : "Aktif"}
          </Link>
        ))}
      </nav>
      {gagal && <p role="alert" className="mt-4 rounded-control bg-danger-soft p-3 text-danger">Status gagal diubah. Muat ulang lalu coba lagi.</p>}
      {error && <p role="alert" className="mt-4 text-danger">Daftar pesanan gagal dimuat.</p>}
      {!error && rows.length === 0 && <p className="mt-6 text-ink-2">Belum ada pesanan dengan status ini.</p>}
      <ul className="mt-4 border-t border-line">
        {rows.map((r) => {
          const i = (flow as readonly string[]).indexOf(r.status);
          const next = i >= 0 ? flow[i + 1] : undefined;
          const prev = i > 0 ? flow[i - 1] : undefined;
          return (
            <li key={r.id} data-kode={r.booking_code} className="border-b border-line py-4">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold"><span className="tabular tracking-[.08em]">{r.booking_code.slice(0, 4)} {r.booking_code.slice(4)}</span><span className="block font-medium">{r.customer_name}</span></p>
                <span className={`rounded-full px-3 py-1 text-[.8125rem] font-medium ${badge[r.status]}`}>{statusLabel[r.status]}</span>
              </div>
              <p className="tabular mt-1 text-ink-2">{r.items.map((x) => `${x.name} ${qtyLabel(x.qty, x.unit)}`).join(", ")}, {rupiah(r.estimated_total)}</p>
              <p className="tabular text-[.8125rem] text-muted">Selesai {waktu(new Date(r.estimated_done))}</p>
              {r.delivery_method === "antar_jemput" && (
                <p className="tabular text-[.8125rem] text-muted">Jemput {r.pickup_at && waktu(new Date(r.pickup_at))}, {r.pickup_address}, ±{r.estimated_distance_km} km, ongkir {r.delivery_fee === null ? "belum dikonfirmasi" : rupiah(r.delivery_fee)}</p>
              )}
              {r.notes && <p className="text-[.8125rem] text-muted">Catatan: {r.notes}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {next && <Move filter={filter} row={r} to={next} label={`Tandai ${statusLabel[next].toLowerCase()}`} className="min-h-11 rounded-control bg-nila px-4 font-medium text-surface hover:bg-nila-hover" />}
                {prev && <Move filter={filter} row={r} to={prev} label="Kembalikan" className={secondary} />}
                <a href={waLink(r.customer_wa, `Halo ${r.customer_name}, pesanan ${r.booking_code} berstatus ${statusLabel[r.status].toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className={secondary}>Chat WA</a>
                {(r.status === "dipesan" || r.status === "diterima") && (
                  <details>
                    <summary className="flex min-h-11 cursor-pointer items-center px-2 text-danger">Batalkan</summary>
                    <Move filter={filter} row={r} to="dibatalkan" label="Ya, batalkan pesanan ini" className="min-h-11 rounded-control border border-danger px-4 font-medium text-danger hover:bg-danger-soft" />
                  </details>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
