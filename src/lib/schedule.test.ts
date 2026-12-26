import { expect, test } from "vitest";
import { doneAt, estimateDone, openLabel, workWeek } from "./schedule";

const work = { work_start: "07:00", work_end: "19:00" };
const at = (s: string) => new Date(`2026-12-${s}+07:00`);

test("order dikerjakan 07.00 sampai 19.00", () => {
  expect(doneAt(at("26T08:00"), 9, work)).toEqual(at("26T17:00"));
  expect(doneAt(at("26T22:00"), 9, work)).toEqual(at("27T16:00"));
  expect(doneAt(at("26T03:00"), 9, work)).toEqual(at("26T16:00"));
  expect(doneAt(at("26T08:00"), 15, work)).toEqual(at("27T11:00"));
  expect(doneAt(at("26T18:00"), 9, work)).toEqual(at("27T15:00"));
});

test("jam 24 penuh dan jam kalender", () => {
  expect(estimateDone(at("26T17:00"), 6, workWeek("00:00", "24:00"), false)).toEqual(at("26T23:00"));
  expect(estimateDone(at("26T17:00"), 6, workWeek("07:00", "20:00"), true)).toEqual(at("27T07:00"));
  expect(openLabel(at("26T10:00"), workWeek("00:00", "24:00"))).toBe("Terima order 24 jam");
});
