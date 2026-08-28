import type {
  Notification,
  NotificationFilter,
} from "@/app/notifications/types/notification";

export const NOTIFICATION_LIMIT = 6;

/** Akhir hari kemarin — label "Follow Up Today" adalah item yang jatuh sebelum hari ini. */
export function isTodayNotification(date: Date, now: Date = new Date()): boolean {
  const today = startOfDay(now);
  const d = startOfDay(date);
  return d.getTime() === today.getTime();
}

export function isTomorrowNotification(date: Date, now: Date = new Date()): boolean {
  const tomorrow = startOfDay(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const d = startOfDay(date);
  return d.getTime() === tomorrow.getTime();
}

export function isPastNotification(date: Date, now: Date = new Date()): boolean {
  return startOfDay(date).getTime() < startOfDay(now).getTime();
}

export function startOfDay(d: Date): Date {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Format tanggal: "13 Apr 2025" */
export function formatFullDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Label relatif hari terhadap sekarang: "Tomorrow" / "Yesterday" / "2 days ago" / dst. */
export function formatRelativeDay(date: Date, now: Date = new Date()): string {
  const diffDays = Math.round((startOfDay(date).getTime() - startOfDay(now).getTime()) / DAY_MS);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === -1) return "Yesterday";

  return diffDays > 1 ? `${diffDays} days from now` : `${Math.abs(diffDays)} days ago`;
}

/** "13 Apr 2025 (Yesterday)" */
export function formatFollowUp(date: Date, now: Date = new Date()): string {
  return `${formatFullDate(date)} (${formatRelativeDay(date, now)})`;
}

/** Awal hari berikutnya. */
export function startOfTomorrow(now: Date = new Date()): Date {
  const tomorrow = startOfDay(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow;
}

/** Kelompokkan notif berdasarkan filter.
 *  - "Follow Up Today": follow-up hari ini ATAU sudah lewat (overdue).
 *  - "Needs to be followed up soon": follow-up besok/lusa (masa depan).
 */
export function getReminderByFilter(
  items: Notification[],
  filter: NotificationFilter,
  now: Date = new Date(),
): { today: Notification[]; soon: Notification[] } {
  const filtered = items.filter(
    (n) => n.type === "reminder" && n.filter.includes(filter),
  );

  const today = filtered.filter((n) => n.date < startOfTomorrow(now));
  const soon = filtered.filter((n) => n.date >= startOfTomorrow(now));

  return { today, soon };
}

/** Jumlah unread per filter (digunakan dot merah / badge). */
export function unreadByFilter(
  items: Notification[],
): Partial<Record<NotificationFilter, number>> {
  const map: Partial<Record<NotificationFilter, number>> = {};
  for (const f of ["follow-up", "withdrawal", "document-in"] as const) {
    map[f] = items.filter((n) => n.type === "reminder" && n.filter.includes(f) && !n.read).length;
  }
  return map;
}

/** Item dengan unread > 0 agar filter punya indikator. */
export function filterHasUnread(
  map: Partial<Record<NotificationFilter, number>>,
  key: NotificationFilter,
): boolean {
  return (map[key] ?? 0) > 0;
}