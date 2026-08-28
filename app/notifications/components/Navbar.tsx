import { useRef, useState } from "react";

import { BellIcon, ChevronDownIcon } from "@/app/icons/Icons";
import Breadcrumb from "@/app/notifications/components/BreadCrumb";
import NotificationPanel from "@/app/notifications/components/NotificationPanel";
import type { BreadcrumbItem } from "@/app/notifications/types/breadcrumb";
import type {
  NotificationFilter,
  NotificationType,
} from "@/app/notifications/types/notification";
import type { UseNotificationsReturn } from "@/app/notifications/lib/useNotifications";

type NavbarProps = Pick<
  UseNotificationsReturn,
  | "items"
  | "activeTab"
  | "activeFilter"
  | "updateCount"
  | "reminderCount"
  | "unreadCount"
  | "markRead"
>;

export default function Navbar({
  items,
  activeTab,
  activeFilter,
  updateCount,
  reminderCount,
  unreadCount,
  markRead,
}: NavbarProps) {
  const [bellOpen, setBellOpen] = useState(false);
  // Tab & filter popover = state LOKAL (tidak memengaruhi halaman).
  const [popTab, setPopTab] = useState<NotificationType>(activeTab);
  const [popFilter, setPopFilter] = useState<NotificationFilter>(activeFilter);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Pages", href: "/" },
    { label: "Notifications" },
  ];

  const openBell = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setBellOpen(true);
  };

  const scheduleCloseBell = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setBellOpen(false), 220);
  };

  return (
    <>
      <header className="flex items-center justify-between">
        <Breadcrumb items={breadcrumbItems} />

        <div className="flex items-center gap-6">
          {/* Bell notification */}
          <div
            className="relative z-50"
            onMouseEnter={openBell}
            onMouseLeave={scheduleCloseBell}
          >
            <button
              type="button"
              aria-label={`Notifications, ${unreadCount} unread`}
              className="group relative flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-gray-100 hover:text-zinc-700"
            >
              <BellIcon className="h-5 w-5 cursor-pointer transition-transform duration-200 group-hover:scale-110" />
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                {unreadCount}
              </span>
            </button>

            {bellOpen && (
              <div
                className="fixed left-1/2 top-[72px] z-50 mt-2 w-[calc(100%-32px)] max-w-[480px] -translate-x-1/2 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl shadow-gray-200/80 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[480px] sm:max-w-none sm:translate-x-0"
                onMouseEnter={openBell}
                onMouseLeave={scheduleCloseBell}
              >
                <div className="border-b border-gray-100 px-4 py-3 text-center">
                  <p className="text-sm font-semibold text-zinc-900">Notifications</p>
                </div>
                <NotificationPanel
                  items={items}
                  activeTab={popTab}
                  activeFilter={popFilter}
                  updateCount={updateCount}
                  reminderCount={reminderCount}
                  onRead={markRead}
                  onTabChange={setPopTab}
                  onFilterChange={setPopFilter}
                  compact
                  collapsedLimit={2}
                />
              </div>
            )}
          </div>

          {/* Account */}
          <button
            type="button"
            className="flex cursor-pointer items-center gap-2.5 rounded-full p-1.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-gray-300"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-800 text-xs font-semibold text-white">
              R
            </span>
            <span className="hidden text-sm font-medium text-zinc-800 sm:block">Ramsey</span>
            <ChevronDownIcon className="hidden h-4 w-4 text-zinc-400 sm:block" />
          </button>
        </div>
      </header>

      {/* Blur overlay saat popover terbuka */}
      {bellOpen && (
        <div className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm" />
      )}
    </>
  );
}