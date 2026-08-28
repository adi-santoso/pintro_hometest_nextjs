import { formatFollowUp } from "@/app/notifications/lib/notification-utils";
import type { Notification } from "@/app/notifications/types/notification";

interface NotificationItemProps {
  notification: Notification;
  onRead: (id: string) => void;
  compact?: boolean;
}

export default function NotificationItem({
  notification,
  onRead,
  compact = false,
}: NotificationItemProps) {
  const unread = !notification.read;

  return (
    <li>
      <button
        type="button"
        onClick={() => onRead(notification.id)}
        className={`flex gap-4 py-2 hover:bg-gray-100 cursor-pointer p-4 w-full text-left ${
          compact ? "gap-3 py-3" : ""
        }`}
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-sky-800 text-xs font-semibold text-white ${
            compact ? "h-7 w-7" : "h-8 w-8"
          }`}
        >
          {notification.initials}
        </span>
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <span className="text-sm text-zinc-800 font-bold">{notification.user}</span>
          <span className="text-sm font-medium text-zinc-800">{notification.detail}</span>
          <span className="text-xs font-normal mt-2">
            Follow Up on <b>{formatFollowUp(notification.date)}</b>
          </span>
        </div>
        {unread && (
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
        )}
      </button>
    </li>
  );
}