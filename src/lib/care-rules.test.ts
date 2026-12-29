import { expect, test } from "vitest";
import { careCode, careNoteFromCode } from "./care-rules";

test("care URL token allowlisted and maps choices to a booking note", () => {
  const code = careCode("katun", "sablon");
  expect(code).toBe("katun-sablon");
  expect(careNoteFromCode(code)).toBe("Dari Cek Bahan: katun atau kemeja; kondisi ada sablon atau bordir — Panas sedang sampai tinggi, sesuaikan dengan label pakaian; Sablon dan bordir tidak boleh terkena setrika langsung");
  expect(careNoteFromCode("katun-sablon-extra")).toBeNull();
  expect(careNoteFromCode("katun-free-text")).toBeNull();
  expect(careNoteFromCode("halus-biasa")).toBeNull();
  expect(careNoteFromCode(null)).toBeNull();
});
