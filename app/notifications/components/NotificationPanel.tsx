"use client";

import { useState } from "react";

import ButtonFilter from "@/app/notifications/components/ButtonFilter";
import NotificationList from "@/app/notifications/components/NotificationList";
import Tabs from "@/app/notifications/components/Tabs";
import { EyeIcon } from "@/app/icons/Icons";
import { unreadByFilter } from "@/app/notifications/lib/notification-utils";
import type {
  Notification,
  NotificationFilter,
  NotificationType,
} from "@/app/notifications/types/notification";

interface NotificationPanelProps {
  items: Notification[];
  activeTab: NotificationType;
  activeFilter: NotificationFilter;
  updateCount: number;
  reminderCount?: number;
  onRead: (id: string) => void;
  onTabChange: (tab: NotificationType) => void;
  onFilterChange: (filter: NotificationFilter) => void;
  compact?: boolean;
  collapsedLimit?: number;
}

/**
 * Bagian reusable antara halaman penuh & popover.
 * Digunakan oleh NotificationsView (halaman) dan Navbar (popover).
 */
export default function NotificationPanel({
  items,
  activeTab,
  activeFilter,
  updateCount,
  reminderCount = 0,
  onRead,
  onTabChange,
  onFilterChange,
  compact = false,
  collapsedLimit = 2,
}: NotificationPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const unreadByFilterCount = unreadByFilter(items);

  const hasMore =
    activeTab === "update"
      ? items.filter((n) => n.type === "update").length > collapsedLimit
      : items.filter(
          (n) =>
            n.type === "reminder" && n.filter.includes(activeFilter),
        ).length > collapsedLimit;

  const toggleExpand = () => setExpanded((v) => !v);

  return (
    <div className="flex flex-col gap-4">
      <Tabs
        active={activeTab}
        updateCount={updateCount}
        reminderCount={reminderCount}
        onChange={onTabChange}
        compact={compact}
        equal={compact}
      />
      {activeTab === "reminder" && (
        <div className={compact ? "px-4 pb-2.5 pt-3" : "px-4"}>
          <ButtonFilter
            active={activeFilter}
            onChange={onFilterChange}
            unreadByFilter={unreadByFilterCount}
            full={compact}
          />
        </div>
      )}

      <div
        className={compact ? "max-h-90 overflow-y-auto" : undefined}
      >
        <NotificationList
          items={items}
          activeTab={activeTab}
          activeFilter={activeFilter}
          onRead={onRead}
          compact={compact}
          expanded={expanded}
          collapsedLimit={collapsedLimit}
        />
      </div>

      {hasMore && (
        <div className="flex items-center justify-center border-t border-gray-100 py-2.5">
          <button
            type="button"
            onClick={toggleExpand}
            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
          >
            <EyeIcon className="h-4 w-4" />
            {expanded ? "Show less" : "See more"}
          </button>
        </div>
      )}
    </div>
  );
}