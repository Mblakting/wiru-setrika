const jakartaDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export type PickupUrgency = "today" | "overdue";
export type PickupState = { date: Date | null; urgency: PickupUrgency | null };

function dayKey(date: Date) {
  const parts = Object.fromEntries(jakartaDay.formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function pickupState(pickupAt: string | null | undefined, now = new Date()): PickupState {
  if (!pickupAt || !Number.isFinite(now.getTime())) return { date: null, urgency: null };

  // Booking timestamps must include Z or an explicit UTC offset. Reject local-time strings.
  if (!/T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(pickupAt)) return { date: null, urgency: null };
  const timestamp = Date.parse(pickupAt);
  if (!Number.isFinite(timestamp)) return { date: null, urgency: null };

  const date = new Date(timestamp);
  const urgency = timestamp <= now.getTime()
    ? "overdue"
    : dayKey(date) === dayKey(now)
      ? "today"
      : null;

  return { date, urgency };
}
