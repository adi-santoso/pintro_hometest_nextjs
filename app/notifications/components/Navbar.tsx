import Link from "next/link";

import { BellIcon, ChevronDownIcon } from "@/app/icons/Icons";
import Breadcrumb from "@/app/notifications/components/BreadCrumb";
import type { BreadcrumbItem } from "@/app/notifications/types/breadcrumb";

const unreadCount = 3;

export default function Navbar() {
  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Pages", href: "/" },
    { label: "Notifications" },
  ];

  return (
    <header className="flex items-center justify-between">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex items-center gap-6">
        {/* Bell notification */}
        <div className="relative">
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
  );
}