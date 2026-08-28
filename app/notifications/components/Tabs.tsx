"use client";

import type { NotificationType } from "@/app/notifications/types/notification";

interface TabsProps {
  active: NotificationType;
  updateCount: number;
  reminderCount?: number;
  onChange: (tab: NotificationType) => void;
  compact?: boolean;
  equal?: boolean;
}

const tabDefinitions: { key: NotificationType; label: string }[] = [
  { key: "reminder", label: "Reminder" },
  { key: "update", label: "Update" },
];

export default function Tabs({
  active,
  updateCount,
  reminderCount = 0,
  onChange,
  compact = false,
  equal = false,
}: TabsProps) {
  return (
    <div
      className={`flex font-bold text-sm/4 overflow-x-auto shadow-[inset_0_-1px_0_0_#9F9D9DFF] ${
        equal ? "" : ""
      } ${compact ? "px-4" : ""}`}
    >
      {tabDefinitions.map((tab) => {
        const isActive = active === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className={`px-8 py-4 flex gap-2 cursor-pointer hover:bg-gray-200 ${
              equal ? "flex-1 justify-center" : ""
            } ${
              isActive
                ? "text-sky-700 border-b-4 border-sky-700"
                : ""
            }`}
          >
            {tab.label}
            {tab.key === "reminder" && reminderCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                {reminderCount}
              </span>
            )}
            {tab.key === "update" && updateCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                {updateCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}