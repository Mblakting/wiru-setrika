import { expect, test } from "vitest";
import { estimate, type Service } from "./pricing";
import { estimateDone } from "./schedule";
const hours = [0, 1, 2, 3, 4, 5, 6].map((day) => ({ day, open: "07:00", close: "20:00" }));
const start = new Date("2026-12-26T17:00:00+07:00");
const s = (unit: "kg" | "pcs", price: number, min_qty: number): Service =>
  ({ slug: unit, name: unit, category: "kiloan", unit, price, min_qty, duration_hours: 6, verification_status: "pending" });
test("contoh PRD: biaya (angka fiktif)", () => {
  const kg = s("kg", 6000, 3);
  expect(estimate([{ service: kg, qty: 2 }]).total).toBe(18000);
  expect(estimate([{ service: kg, qty: 2 }, { service: s("pcs", 25000, 1), qty: 1 }], 5000).total).toBe(48000);
  expect(estimate([{ service: kg, qty: 4.25 }]).total).toBe(25800);
});
test("contoh PRD: jam selesai", () => {
  expect(estimateDone(start, 6, hours, false)).toEqual(new Date("2026-12-27T10:00:00+07:00"));
  expect(estimateDone(start, 6, hours, true)).toEqual(new Date("2026-12-27T07:00:00+07:00"));
  expect(estimateDone(start, 6, hours.map((h) => ({ ...h, open: "00:00", close: "24:00" })), false)).toEqual(new Date("2026-12-26T23:00:00+07:00"));
});
