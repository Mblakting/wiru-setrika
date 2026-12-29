import { expect, test } from "vitest";
import { pickupState } from "./pickup";

const now = new Date("2026-12-28T17:10:00.000Z"); // 29 Desember, 00.10 WIB

test("pickup hari ini memakai kalender Asia/Jakarta", () => {
  expect(pickupState("2026-12-29T22:00:00+07:00", now).urgency).toBe("today");
  expect(pickupState("2026-12-28T18:00:00Z", now).urgency).toBe("today");
});

test("pickup yang sudah lewat ditandai terlewat", () => {
  expect(pickupState("2026-12-29T00:09:00+07:00", now).urgency).toBe("overdue");
  expect(pickupState("2026-12-28T23:59:00+07:00", now).urgency).toBe("overdue");
});

test("pickup hari berikutnya tidak mendapat badge", () => {
  expect(pickupState("2026-12-30T08:00:00+07:00", now).urgency).toBeNull();
});

test("pickup kosong, lokal tanpa offset, atau invalid aman", () => {
  for (const value of [null, undefined, "", "not-a-date", "2026-12-29T08:00"]) {
    expect(pickupState(value, now)).toEqual({ date: null, urgency: null });
  }
  expect(pickupState("2026-12-29T08:00:00+07:00", new Date(Number.NaN)).urgency).toBeNull();
});
