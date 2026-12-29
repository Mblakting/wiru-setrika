import { expect, test } from "vitest";
import { normalizeTrackingInput, parseTrackCode } from "./validation";

test("tracking membersihkan kode, fragment, dan URL penuh sebelum submit", () => {
  const inputs = [
    ["#ABCDEF24", "ABCDEF24"],
    ["#ABCD EF24", "ABCDEF24"],
    ["abcd-ef24", "ABCDEF24"],
    ["https://wiru-setrika.vercel.app/tracking#ABCDEF24", "ABCDEF24"],
  ] as const;
  for (const [input, expected] of inputs) {
    expect(normalizeTrackingInput(input)).toBe(expected);
    expect(parseTrackCode({ code: normalizeTrackingInput(input) })).toBe(expected);
  }
});

test("tracking menerima prefiks 'Kode booking:' saat ditempel", () => {
  const clean = normalizeTrackingInput("Kode booking: ABCD EF24");
  expect(clean).toBe("ABCDEF24");
  expect(parseTrackCode({ code: clean })).toBe("ABCDEF24");
});

test("tracking menolak input kosong atau kode yang tidak ada di alfabet booking", () => {
  expect(normalizeTrackingInput("")).toBe("");
  expect(parseTrackCode({ code: normalizeTrackingInput("") })).toBeNull();
  expect(parseTrackCode({ code: normalizeTrackingInput("abcd-ef20") })).toBeNull();
});
