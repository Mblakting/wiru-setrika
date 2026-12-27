import { deliveryFee, estimate, type DeliveryRules, type Service } from "./pricing";
import { doneAt } from "./schedule";
import { normalizeWa, type BookingInput } from "./validation";

export type BookingOutlet = DeliveryRules & { work_start: string; work_end: string };

/** Menyusun baris booking dari data DB. Angka dari browser tidak pernah dipakai. */
export function buildBooking(input: BookingInput, outlet: BookingOutlet, services: Service[], now: Date) {
  const picked = input.items.map((i) => ({ service: services.find((s) => s.id === i.serviceId), qty: i.qty }));
  if (picked.some((p) => !p.service || p.service.price === null) || new Set(input.items.map((i) => i.serviceId)).size !== input.items.length) {
    return { field: "items", error: "Layanan tidak tersedia" } as const;
  }
  const delivery = input.method === "antar_jemput";
  const pickup = delivery ? new Date(input.pickupAt!) : null;
  // toleransi 5 menit untuk selisih jam perangkat; paling jauh 14 hari
  if (pickup && (pickup.getTime() < now.getTime() - 5 * 60_000 || pickup.getTime() > now.getTime() + 14 * 86400_000)) {
    return { field: "pickupAt", error: "Jadwal jemput harus antara sekarang dan 14 hari ke depan" } as const;
  }
  const km = delivery ? input.distanceKm : null;
  const result = estimate(picked as { service: Service; qty: number }[], { rules: outlet, method: input.method, km });
  if (result.total === null) return { field: "items", error: "Berat atau jumlah di luar batas" } as const;
  const done = result.hours === null ? null : doneAt(pickup ?? now, result.hours, outlet);
  if (!done) return { field: "items", error: "Lama pengerjaan belum diatur" } as const;
  const kg = result.lines.reduce((a, l) => a + (l.service.unit === "kg" ? l.billed! : 0), 0);
  return {
    row: {
      customer_name: input.name,
      customer_wa: normalizeWa(input.whatsapp)!,
      delivery_method: input.method,
      pickup_address: delivery ? input.address : null,
      pickup_at: pickup?.toISOString() ?? null,
      estimated_distance_km: km === null ? null : Math.round(km * 10) / 10,
      distance_note: delivery ? "Perkiraan pelanggan dari Kec. Ngawen, dikonfirmasi saat jemput" : null,
      delivery_fee: deliveryFee(outlet, input.method, km, kg),
      items: result.lines.map((l) => ({ serviceId: l.service.id, slug: l.service.slug, name: l.service.name, unit: l.service.unit, qty: l.billed!, unitPrice: l.service.price!, subtotal: l.subtotal! })),
      estimated_total: result.total,
      estimated_done: done.toISOString(),
      notes: input.notes || null,
      consent_at: now.toISOString(),
    },
  } as const;
}
