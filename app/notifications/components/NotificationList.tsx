import {
  getReminderByFilter,
} from "@/app/notifications/lib/notification-utils";
import NotificationItem from "@/app/notifications/components/NotificationItem";
import type {
  Notification,
  NotificationFilter,
  NotificationType,
} from "@/app/notifications/types/notification";

interface NotificationListProps {
  items: Notification[];
  activeTab: NotificationType;
  activeFilter: NotificationFilter;
  onRead: (id: string) => void;
  compact?: boolean;
  expanded?: boolean;
  collapsedLimit?: number;
}

function SectionHeader({ title }: { title: string }) {
  return <div className="px-4 pt-2 text-sm font-bold">{title}</div>;
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="px-4 py-8 text-center text-sm text-zinc-400">{message}</div>
  );
}

export default function NotificationList({
  items,
  activeTab,
  activeFilter,
  onRead,
  compact = false,
  expanded = false,
  collapsedLimit = 2,
}: NotificationListProps) {
  if (activeTab === "update") {
    const updates = items.filter((n) => n.type === "update");
    const visible = expanded ? updates : updates.slice(0, collapsedLimit);

    if (visible.length === 0) {
      return <EmptyState message="Tidak ada notifikasi pada kategori ini." />;
    }

    return (
      <div className="flex flex-col gap-2">
        {visible.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRead={onRead}
            compact={compact}
          />
        ))}
      </div>
    );
  }

  const { today, soon } = getReminderByFilter(items, activeFilter);
  const todayVisible = expanded ? today : today.slice(0, collapsedLimit);
  const soonVisible = expanded ? soon : soon.slice(0, collapsedLimit);

  if (today.length === 0 && soon.length === 0) {
    return <EmptyState message="Tidak ada notifikasi pada kategori ini." />;
  }

  return (
    <div className="flex flex-col gap-2">
      {today.length > 0 && (
        <>
          <SectionHeader title="Follow Up Today" />
          {todayVisible.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onRead={onRead}
              compact={compact}
            />
          ))}
        </>
      )}

      {soon.length > 0 && (
        <>
          <SectionHeader title="Needs to be followed up soon" />
          {soonVisible.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onRead={onRead}
              compact={compact}
            />
          ))}
        </>
      )}
    </div>
  );
}