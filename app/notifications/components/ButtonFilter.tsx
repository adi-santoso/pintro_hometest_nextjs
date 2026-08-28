"use client";

import { filterHasUnread } from "@/app/notifications/lib/notification-utils";
import type { NotificationFilter } from "@/app/notifications/types/notification";

interface ButtonFilterProps {
  active: NotificationFilter;
  onChange: (filter: NotificationFilter) => void;
  unreadByFilter?: Partial<Record<NotificationFilter, number>>;
  compact?: boolean;
  full?: boolean;
}

const filterDefinitions: { key: NotificationFilter; label: string }[] = [
  { key: "follow-up", label: "Follow Up" },
  { key: "withdrawal", label: "Withdrawal" },
  { key: "document-in", label: "Document IN" },
];

export default function ButtonFilter({
  active,
  onChange,
  unreadByFilter = {},
  compact = false,
  full = false,
}: ButtonFilterProps) {
  return (
    <div
      className={`flex gap-2 flex-wrap ${full ? "flex-nowrap" : ""} ${
        compact ? "px-4 pb-2.5 pt-3" : ""
      }`}
    >
      {filterDefinitions.map((filter) => {
        const isActive = active === filter.key;
        const hasUnread = filterHasUnread(unreadByFilter, filter.key);
        return (
          <button
            key={filter.key}
            type="button"
            onClick={() => onChange(filter.key)}
            className={`p-2 relative border rounded-lg hover:bg-sky-100 cursor-pointer text-sm font-semibold ${
              full ? "flex-1 items-center justify-center" : ""
            } ${
              isActive
                ? "border-sky-600 text-sky-700"
                : "border-sky-600/40 text-sky-700"
            }`}
          >
            {filter.label}
            {hasUnread && (
              <span className="absolute right-[-3px] top-[-3px] flex h-2 min-w-2 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white"></span>
            )}
          </button>
        );
      })}
    </div>
  );
}