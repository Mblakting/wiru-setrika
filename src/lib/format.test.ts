import { expect, test } from "vitest";
import { qtyLabel, rupiah, waktu } from "./format";
test("format lokal", () => {
  expect(rupiah(18000)).toBe("Rp18.000");
  expect(qtyLabel(3.5, "kg")).toBe("3,5 kg");
  expect(waktu(new Date("2026-12-28T09:00:00Z"))).toBe("Sen, 28 Des, 16.00 WIB");
});
