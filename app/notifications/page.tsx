import NotificationsClient from "@/app/notifications/components/NotificationsClient";
import type {
  NotificationFilter,
  NotificationType,
} from "@/app/notifications/types/notification";

const TABS: NotificationType[] = ["reminder", "update"];
const FILTERS: NotificationFilter[] = ["follow-up", "withdrawal", "document-in"];

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; filter?: string }>;
}) {
  const sp = await searchParams;

  const tab: NotificationType = TABS.includes(sp.tab as NotificationType)
    ? (sp.tab as NotificationType)
    : "reminder";
  const filter: NotificationFilter = FILTERS.includes(
    sp.filter as NotificationFilter,
  )
    ? (sp.filter as NotificationFilter)
    : "follow-up";

  return (
    <main className="flex min-h-screen gap-4 flex-col">
      <NotificationsClient initialTab={tab} initialFilter={filter} />
    </main>
  );
}