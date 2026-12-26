import { expect, test } from "vitest";
import { durationLabel } from "./format";
import { hoursPerDay, openLabel } from "./schedule";
import { orderMessage, waLink } from "./wa";

const week = (open: string, close: string) => [0, 1, 2, 3, 4, 5, 6].map((day) => ({ day, open, close }));

test("durasi ramah pelanggan", () => {
  const perDay = hoursPerDay(week("07:00", "20:00"), false);
  expect(perDay).toBe(13);
  expect([6, 26, 39].map((h) => durationLabel(h, perDay))).toEqual(["± 6 jam", "± 2 hari", "± 3 hari"]);
  expect(durationLabel(48, hoursPerDay(week("00:00", "24:00"), false))).toBe("± 2 hari");
});

test("label jam buka", () => {
  const now = new Date("2026-12-26T10:00:00+07:00");
  expect(openLabel(now, week("00:00", "24:00"))).toBe("Buka 24 jam");
  expect(openLabel(now, week("07:00", "20:00"))).toBe("Hari ini 07.00-20.00");
});

test("ringkasan WA tidak mengarang ongkir", () => {
  const text = orderMessage({ brand: "Wiru Setrika", lines: [{ name: "Setrika Kiloan", qty: 3, unit: "kg", subtotal: 12000 }], method: "antar_jemput", total: 12000, done: null });
  expect(text).toContain("3 kg = Rp12.000");
  expect(text).toContain("belum termasuk ongkir");
  expect(text).toContain("Estimasi selesai: mohon dikonfirmasi");
  expect(waLink("6281553690671", "a & b")).toBe("https://wa.me/6281553690671?text=a%20%26%20b");
});
