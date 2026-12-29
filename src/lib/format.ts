const num = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });
export const rupiah = (n: number) => `Rp${num.format(n)}`;
export const qtyLabel = (n: number, unit: string) => `${num.format(n)} ${unit}`;
export const kmLabel = (n: number) => `${num.format(n)} km`;
export function waktu(d: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", weekday: "short", day: "numeric",
    month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.weekday}, ${p.day} ${p.month}, ${p.hour}.${p.minute} WIB`;
}

function calendarDay(d: Date) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(d).map((x) => [x.type, x.value]));
  return Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
}

export function estimateTimeLabel(now: Date, done: Date) {
  const days = Math.round((calendarDay(done) - calendarDay(now)) / 86_400_000);
  const time = waktu(done).split(", ").slice(2).join(", ");
  if (days === 0) return `Kira-kira hari ini, ${time}`;
  if (days === 1) return `Kira-kira besok, ${time}`;
  return `Kira-kira ${waktu(done)}`;
}

/** Durasi dalam bahasa pelanggan. Jam kerja diubah menjadi perkiraan hari kerja. */
export function durationLabel(hours: number, hoursPerDay: number) {
  if (hours < hoursPerDay) return `± ${hours} jam`;
  return `± ${Math.ceil(hours / hoursPerDay - 1e-9)} hari`;
}
