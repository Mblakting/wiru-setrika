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
