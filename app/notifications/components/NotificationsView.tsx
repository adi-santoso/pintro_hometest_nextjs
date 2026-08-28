"use client";

import NotificationPanel from "@/app/notifications/components/NotificationPanel";
import type { UseNotificationsReturn } from "@/app/notifications/lib/useNotifications";

type NotificationsViewProps = Pick<
  UseNotificationsReturn,
  | "items"
  | "activeTab"
  | "activeFilter"
  | "updateCount"
  | "reminderCount"
  | "markRead"
  | "changeTab"
  | "changeFilter"
>;

export default function NotificationsView({
  items,
  activeTab,
  activeFilter,
  updateCount,
  reminderCount,
  markRead,
  changeTab,
  changeFilter,
}: NotificationsViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Notifications</h1>

      <div className="bg-white rounded-lg flex flex-col gap-4 pb-4">
        <NotificationPanel
          items={items}
          activeTab={activeTab}
          activeFilter={activeFilter}
          updateCount={updateCount}
          reminderCount={reminderCount}
          onRead={markRead}
          onTabChange={changeTab}
          onFilterChange={changeFilter}
        />
      </div>
    </div>
  );
}