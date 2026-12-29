export type Opening = { day: number; open: string; close: string };
const WIB = 7 * 3600_000, MIN = 60_000, DAY = 86400_000;
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

export const isAlwaysOpen = (h: Opening[]) =>
  new Set(h.filter((o) => o.open === "00:00" && o.close === "24:00").map((o) => o.day)).size === 7;

export function estimateDone(start: Date, hours: number, opening: Opening[], countsClosed: boolean): Date | null {
  if (isAlwaysOpen(opening)) return new Date(start.getTime() + hours * 3600_000);
  let t = start.getTime() + WIB + (countsClosed ? hours * 3600_000 : 0);
  let left = countsClosed ? 0 : hours * 60 * MIN;
  const first = Math.floor(t / DAY) * DAY;
  for (let i = 0; i < 400; i++) {
    const day = first + i * DAY;
    const slots = opening.filter((o) => o.day === new Date(day).getUTCDay()).sort((a, b) => minutes(a.open) - minutes(b.open));
    for (const s of slots) {
      const open = day + minutes(s.open) * MIN, close = day + minutes(s.close) * MIN;
      if (t >= close) continue;
      const from = Math.max(t, open);
      if (left <= close - from) return new Date(from + left - WIB);
      left -= close - from;
      t = close;
    }
  }
  return null;
}

const hhmm = (t: string) => t.replace(":", ".");

/** Jam buka rata-rata per hari buka. 24 bila jam tutup ikut dihitung. */
export function hoursPerDay(opening: Opening[], countsClosed: boolean) {
  const days = new Set(opening.map((o) => o.day)).size;
  if (countsClosed || isAlwaysOpen(opening) || days === 0) return 24;
  return opening.reduce((sum, o) => sum + minutes(o.close) - minutes(o.open), 0) / days / 60;
}

/** Label jam buka hari ini (WIB). */
export function openLabel(now: Date, opening: Opening[]) {
  if (isAlwaysOpen(opening)) return "Terima order 24 jam";
  const day = new Date(now.getTime() + WIB).getUTCDay();
  const slots = opening.filter((o) => o.day === day);
  if (slots.length === 0) return "Hari ini tutup";
  return `Hari ini ${slots.map((s) => `${hhmm(s.open)}-${hhmm(s.close)}`).join(", ")}`;
}

/** Order diterima kapan saja, tetapi hanya dikerjakan di jam kerja ini setiap hari. */
export const workWeek = (open: string, close: string): Opening[] => [0, 1, 2, 3, 4, 5, 6].map((day) => ({ day, open, close }));

export function isWithinWorkHours(now: Date, work: { work_start: string; work_end: string }) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map((x) => [x.type, x.value]));
  const current = Number(parts.hour) * 60 + Number(parts.minute);
  return current >= minutes(work.work_start) && current < minutes(work.work_end);
}

export function doneAt(start: Date, hours: number, work: { work_start: string; work_end: string }) {
  return estimateDone(start, hours, workWeek(work.work_start, work.work_end), false);
}
