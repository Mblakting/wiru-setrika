const num = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });
export const rupiah = (n: number) => `Rp${num.format(n)}`;
export const qtyLabel = (n: number, unit: string) => `${num.format(n)} ${unit}`;
export function waktu(d: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", weekday: "short", day: "numeric",
    month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.weekday}, ${p.day} ${p.month}, ${p.hour}.${p.minute} WIB`;
}

/** Durasi dalam bahasa pelanggan. Jam kerja diubah menjadi perkiraan hari kerja. */
export function durationLabel(hours: number, hoursPerDay: number) {
  if (hours < hoursPerDay) return `± ${hours} jam`;
  return `± ${Math.ceil(hours / hoursPerDay - 1e-9)} hari`;
}
