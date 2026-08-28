"use client";

import Navbar from "@/app/notifications/components/Navbar";
import NotificationsView from "@/app/notifications/components/NotificationsView";
import { useNotifications } from "@/app/notifications/lib/useNotifications";
import { notificationsSeed } from "@/app/notifications/data/notifications";
import type {
  Notification,
  NotificationFilter,
  NotificationType,
} from "@/app/notifications/types/notification";

interface NotificationsClientProps {
  initialTab: NotificationType;
  initialFilter: NotificationFilter;
  initialNotifications?: Notification[];
}

/**
 * Client wrapper — memegang satu state `useNotifications`.
 * Navbar (popover) & halaman (NotificationsView) berbagi state yang sama.
 */
export default function NotificationsClient({
  initialTab,
  initialFilter,
  initialNotifications = notificationsSeed,
}: NotificationsClientProps) {
  const notifications = useNotifications(
    initialTab,
    initialFilter,
    initialNotifications,
  );

  return (
    <>
      <Navbar {...notifications} />
      <NotificationsView {...notifications} />
    </>
  );
}