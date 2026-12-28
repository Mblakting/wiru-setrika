import { expect, test } from "vitest";
import { buildBooking } from "./booking";
import { careAdvice, conditions, fabrics } from "./care-rules";
import type { Service } from "./pricing";
import { timeline } from "./timeline";
import { bookingSchema, normalizeWa, parseTrackCode, trackSchema } from "./validation";
import { safeSiteUrl } from "./site-url";

const id = "9b2f7c1e-3a4d-4e2a-9d6c-1f2a3b4c5d6e";
const service: Service = { id, slug: "setrika-kiloan", name: "Setrika Kiloan", category: "kiloan", unit: "kg", price: 4000, min_qty: 3, duration_mode: "per_kg", duration_hours: null, duration_hours_per_kg: 3, verification_status: "pending" };
const outlet = { free_radius_km: 10, delivery_rate_per_km: 1000, delivery_rate_per_kg: null, work_start: "07:00", work_end: "19:00" };
const input = { name: "Nama Uji", whatsapp: "0812-0000-0000", method: "antar_sendiri" as const, distanceKm: null, address: "", pickupAt: null, items: [{ serviceId: id, qty: 2 }], notes: "", consent: true as const, website: "" };
const now = new Date("2026-12-26T22:00:00+07:00");

test("normalisasi WA", () => {
  for (const v of ["081200000000", "+62 812-0000-0000", "62081200000000", "6281200000000"]) expect(normalizeWa(v)).toBe("6281200000000");
  for (const v of ["12345", "02121212121", "abc"]) expect(normalizeWa(v)).toBeNull();
});

test("server menghitung ulang dari data DB", () => {
  const r = buildBooking(input, outlet, [service], now);
  expect(r.row).toMatchObject({ estimated_total: 12000, delivery_fee: 0, customer_wa: "6281200000000", estimated_done: "2026-12-27T09:00:00.000Z" });
});

test("antar-jemput wajib alamat, jarak, jadwal; jadwal tidak boleh lampau", () => {
  expect(bookingSchema.safeParse({ ...input, method: "antar_jemput" }).success).toBe(false);
  const full = { ...input, method: "antar_jemput" as const, address: "Alamat uji", distanceKm: 12, pickupAt: "2026-12-25T10:00:00+07:00" };
  expect(buildBooking(full, outlet, [service], now).error).toBeTruthy();
  expect(buildBooking({ ...full, pickupAt: "2026-12-27T08:00:00+07:00" }, outlet, [service], now).row).toMatchObject({ delivery_fee: null, estimated_total: 12000 });
});

test("layanan tak dikenal atau dobel ditolak", () => {
  expect(buildBooking(input, outlet, [], now).error).toBeTruthy();
  expect(buildBooking({ ...input, items: [input.items[0], input.items[0]] }, outlet, [service], now).error).toBeTruthy();
});

test("timeline mengabaikan rollback", () => {
  const log = (status: "diterima" | "disetrika", m: string) => ({ status, changed_at: `2026-12-26T09:${m}:00Z` });
  const logs = [log("diterima", "00"), log("disetrika", "05"), log("diterima", "06"), log("disetrika", "10")];
  expect(timeline(logs, "disetrika").map((t) => t.at.slice(14, 16))).toEqual(["00", "10"]);
  expect(timeline(logs, "diterima")).toHaveLength(1);
});

test("Smart Care: 20 kombinasi punya saran", () => {
  let n = 0;
  for (const [f] of fabrics) for (const [c] of conditions) {
    const a = careAdvice(f, c);
    expect(a.tips.length).toBeGreaterThan(0);
    expect(a.confirm).toBe(f === "halus" || f === "sprei" || c === "payet");
    n++;
  }
  expect(n).toBe(20);
});

test("error jadwal menunjuk field pickupAt; jarak diabaikan saat antar sendiri", () => {
  const late = { ...input, method: "antar_jemput" as const, address: "Alamat uji", distanceKm: 5, pickupAt: "2027-02-01T10:00:00+07:00" };
  expect(buildBooking(late, outlet, [service], now)).toMatchObject({ field: "pickupAt" });
  expect(bookingSchema.safeParse({ ...input, distanceKm: 999 }).success).toBe(true);
  expect(buildBooking({ ...input, distanceKm: 999 }, outlet, [service], now).row).toMatchObject({ estimated_distance_km: null, delivery_fee: 0 });
  expect(bookingSchema.safeParse({ ...late, distanceKm: 999 }).success).toBe(false);
});

test("booking dan tracking menolak properti asing atau bentuk body yang salah", () => {
  expect(bookingSchema.safeParse({ ...input, extra: "unexpected" }).success).toBe(false);
  expect(bookingSchema.safeParse({ ...input, items: [{ ...input.items[0], price: 1 }] }).success).toBe(false);
  expect(trackSchema.safeParse({ code: "ABCDEFGH" }).success).toBe(true);
  expect(trackSchema.safeParse({ code: "ABCDEFGH", name: "Nama" }).success).toBe(false);
  expect(trackSchema.safeParse({ code: ["ABCDEFGH"] }).success).toBe(false);
});

test("payload BookingForm dan Tracker sesuai kontrak API strict", () => {
  const bookingPayload = {
    name: input.name, whatsapp: input.whatsapp, method: input.method, distanceKm: input.distanceKm,
    address: input.address, pickupAt: input.pickupAt, items: input.items, notes: input.notes,
    consent: input.consent, website: input.website,
  };
  expect(bookingSchema.safeParse(bookingPayload).success).toBe(true);
  expect(bookingSchema.safeParse({
    ...bookingPayload, method: "antar_jemput", distanceKm: 12, address: "Alamat contoh",
    pickupAt: "2026-12-28T10:00:00+07:00",
  }).success).toBe(true);
  expect(parseTrackCode({ code: "ABCD EFGH" })).toBe("ABCDEFGH");
  expect(parseTrackCode({ code: "ABCD-EFGH" })).toBe("ABCDEFGH");
  expect(parseTrackCode({ code: "ABCD-EFGH", extra: true })).toBeNull();
});

test("URL situs menerima HTTP(S) valid dan mengabaikan env malformed", () => {
  expect(safeSiteUrl("https://wiru.example/path")?.origin).toBe("https://wiru.example");
  expect(safeSiteUrl("wiru.example")).toBeUndefined();
  expect(safeSiteUrl("javascript:alert(1)")).toBeUndefined();
});
