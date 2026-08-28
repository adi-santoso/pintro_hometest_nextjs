"use client";

import { useMemo, useState } from "react";

import { notificationsSeed } from "@/app/notifications/data/notifications";
import type {
  Notification,
  NotificationFilter,
  NotificationType,
} from "@/app/notifications/types/notification";

export interface UseNotificationsReturn {
  items: Notification[];
  activeTab: NotificationType;
  activeFilter: NotificationFilter;
  updateCount: number;
  unreadCount: number;
  reminderCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
  changeTab: (tab: NotificationType) => void;
  changeFilter: (filter: NotificationFilter) => void;
}

/**
 * State satu-sumber untuk notifikasi, dipakai halaman & popover.
 * Tanpa routing/URL — sesuai fokus spec (slicing + interaksi).
 */
export function useNotifications(
  initialTab: NotificationType,
  initialFilter: NotificationFilter,
  initialItems: Notification[] = notificationsSeed,
): UseNotificationsReturn {
  const [items, setItems] = useState<Notification[]>(initialItems);
  const [activeTab, setActiveTab] = useState<NotificationType>(initialTab);
  const [activeFilter, setActiveFilter] =
    useState<NotificationFilter>(initialFilter);

  const updateCount = useMemo(
    () => items.filter((n) => n.type === "update" && !n.read).length,
    [items],
  );
  const reminderCount = useMemo(
    () => items.filter((n) => n.type === "reminder" && !n.read).length,
    [items],
  );
  const unreadCount = useMemo(
    () => items.filter((n) => !n.read).length,
    [items],
  );

  const markRead = (id: string) =>
    setItems((current) =>
      current.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );

  const markAllRead = () =>
    setItems((current) => current.map((n) => ({ ...n, read: true })));

  const changeTab = (tab: NotificationType) => setActiveTab(tab);
  const changeFilter = (filter: NotificationFilter) => setActiveFilter(filter);

  return {
    items,
    activeTab,
    activeFilter,
    updateCount,
    reminderCount,
    unreadCount,
    markRead,
    markAllRead,
    changeTab,
    changeFilter,
  };
}