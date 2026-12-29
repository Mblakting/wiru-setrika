import { expect, test } from "vitest";
import { estimateTimeLabel, kmLabel, qtyLabel, rupiah, waktu } from "./format";
test("format lokal", () => {
  expect(rupiah(18000)).toBe("Rp18.000");
  expect(qtyLabel(3.5, "kg")).toBe("3,5 kg");
  expect(kmLabel(10.1)).toBe("10,1 km");
  expect(waktu(new Date("2026-12-28T09:00:00Z"))).toBe("Sen, 28 Des, 16.00 WIB");
  expect(estimateTimeLabel(new Date("2026-12-29T02:00:00Z"), new Date("2026-12-29T08:00:00Z"))).toBe("Kira-kira hari ini, 15.00 WIB");
  expect(estimateTimeLabel(new Date("2026-12-29T16:00:00Z"), new Date("2026-12-29T18:00:00Z"))).toBe("Kira-kira besok, 01.00 WIB");
});
