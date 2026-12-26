export type Service = { slug: string; name: string; category: "kiloan" | "satuan" | "express"; unit: "kg" | "pcs" | "pasang";
  price: number | null; min_qty: number; duration_hours: number | null; verification_status: "pending" | "verified" };
export type Zone = { id: string; name: string; fee: number };

export function billedQty(s: Service, qty: number): number | null {
  if (!Number.isFinite(qty)) return null;
  if (s.unit === "kg") return qty < 0.5 || qty > 50 ? null : Math.ceil(Math.max(qty, s.min_qty) * 10 - 1e-9) / 10;
  return !Number.isInteger(qty) || qty < 1 || qty > 50 ? null : Math.max(qty, Math.ceil(s.min_qty));
}
export function estimate(items: { service: Service; qty: number }[], fee = 0) {
  let total = fee;
  let hours: number | null = 0;
  const lines = items.map(({ service, qty }) => {
    const billed = billedQty(service, qty);
    const subtotal = billed === null || service.price === null ? null : Math.round(billed * service.price);
    total += subtotal ?? 0;
    hours = hours === null || service.duration_hours === null ? null : Math.max(hours, service.duration_hours);
    return { service, billed, subtotal };
  });
  const valid = lines.length > 0 && lines.every((l) => l.subtotal !== null);
  return { lines, total: valid ? total : null, hours: valid ? (hours as number | null) : null };
}
