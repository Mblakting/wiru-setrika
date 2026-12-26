import { expect, test } from "vitest";
import { durationLabel } from "./format";
import { hoursPerDay, workWeek } from "./schedule";
import { orderMessage, waLink } from "./wa";

test("durasi ramah pelanggan", () => {
  const perDay = hoursPerDay(workWeek("07:00", "20:00"), false);
  expect([6, 26, 39].map((h) => durationLabel(h, perDay))).toEqual(["± 6 jam", "± 2 hari", "± 3 hari"]);
});

test("ringkasan WA tidak mengarang ongkir", () => {
  const base = { brand: "Wiru Setrika", lines: [{ name: "Setrika Kiloan", qty: 3, unit: "kg", subtotal: 12000 }], method: "antar_jemput" as const, km: 12, total: 12000, done: null };
  expect(orderMessage({ ...base, fee: null })).toContain("belum termasuk ongkir");
  expect(orderMessage({ ...base, fee: 0 })).toContain("Ongkir: gratis");
  expect(waLink("6281553690671", "a & b")).toBe("https://wa.me/6281553690671?text=a%20%26%20b");
});
