export type Service = {
  id: string; slug: string; name: string; category: "kiloan" | "satuan" | "express"; unit: "kg" | "pcs" | "pasang";
  price: number | null; min_qty: number; duration_mode: "fixed" | "per_kg"; duration_hours: number | null;
  duration_hours_per_kg: number | null; verification_status: "pending" | "verified";
};
export type DeliveryRules = { free_radius_km: number; delivery_rate_per_km: number | null; delivery_rate_per_kg: boolean | null };
export type Method = "antar_sendiri" | "antar_jemput";
export const MAX_KM = 50;

export function billedQty(s: Service, qty: number): number | null {
  if (!Number.isFinite(qty)) return null;
  if (s.unit === "kg") return qty < 0.5 || qty > 50 ? null : Math.ceil(Math.max(qty, s.min_qty) * 10 - 1e-9) / 10;
  return !Number.isInteger(qty) || qty < 1 || qty > 50 ? null : Math.max(qty, Math.ceil(s.min_qty));
}

export function serviceHours(s: Service, billed: number): number | null {
  if (s.duration_mode === "fixed") return s.duration_hours;
  return s.duration_hours_per_kg === null ? null : Math.ceil(billed * s.duration_hours_per_kg - 1e-9);
}

/** 0 = gratis. null = belum bisa dihitung, dikonfirmasi lewat WA. */
export function deliveryFee(rules: DeliveryRules, method: Method, km: number | null, kg: number): number | null {
  if (method === "antar_sendiri") return 0;
  if (km === null || !Number.isFinite(km) || km < 0 || km > MAX_KM) return null;
  if (km <= rules.free_radius_km) return 0;
  if (rules.delivery_rate_per_km === null || rules.delivery_rate_per_kg === null) return null;
  const extra = Math.ceil(km - rules.free_radius_km - 1e-9);
  return Math.round(extra * rules.delivery_rate_per_km * (rules.delivery_rate_per_kg ? Math.max(kg, 1) : 1));
}

export function estimate(items: { service: Service; qty: number }[], delivery?: { rules: DeliveryRules; method: Method; km: number | null }) {
  let subtotalSum = 0, kg = 0;
  let hours: number | null = 0;
  const lines = items.map(({ service, qty }) => {
    const billed = billedQty(service, qty);
    const subtotal = billed === null || service.price === null ? null : Math.round(billed * service.price);
    subtotalSum += subtotal ?? 0;
    if (billed !== null && service.unit === "kg") kg += billed;
    const h = billed === null ? null : serviceHours(service, billed);
    hours = hours === null || h === null ? null : Math.max(hours, h);
    return { service, billed, subtotal };
  });
  const valid = lines.length > 0 && lines.every((l) => l.subtotal !== null);
  const fee = delivery ? deliveryFee(delivery.rules, delivery.method, delivery.km, kg) : 0;
  // total tidak memasukkan ongkir yang belum diketahui
  return { lines, fee, total: valid ? subtotalSum + (fee ?? 0) : null, hours: valid ? (hours as number | null) : null };
}

/** Kalimat tarif di luar radius gratis. */
export function farRateText(rules: DeliveryRules) {
  if (rules.delivery_rate_per_km === null || rules.delivery_rate_per_kg === null) return "ongkirnya dikonfirmasi lewat WA";
  const rate = new Intl.NumberFormat("id-ID").format(rules.delivery_rate_per_km);
  return `tambah Rp${rate} per km${rules.delivery_rate_per_kg ? " per kg" : ""}`;
}
