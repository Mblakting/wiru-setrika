export const flow = ["dipesan", "diterima", "disetrika", "dikemas", "siap", "selesai"] as const;
export type Status = (typeof flow)[number] | "dibatalkan";
export const statusLabel: Record<Status, string> = {
  dipesan: "Dipesan", diterima: "Diterima", disetrika: "Disetrika", dikemas: "Dikemas", siap: "Siap", selesai: "Selesai", dibatalkan: "Dibatalkan",
};
const index = (s: Status) => (flow as readonly string[]).indexOf(s);

/** Waktu tiap tahap = saat terakhir MAJU ke tahap itu. Mundur dan ubah catatan diabaikan. */
export function timeline(logs: { status: Status; changed_at: string }[], current: Status) {
  const at = new Map<Status, string>();
  let prev = -1;
  for (const l of [...logs].sort((a, b) => Date.parse(a.changed_at) - Date.parse(b.changed_at))) {
    const i = index(l.status);
    if (i > prev) at.set(l.status, l.changed_at);
    if (i >= 0) prev = i;
  }
  const upto = current === "dibatalkan" ? -1 : index(current);
  return flow.filter((s) => s !== "dipesan" && s !== "selesai" && index(s) <= upto && at.has(s)).map((status) => ({ status, at: at.get(status)! }));
}
