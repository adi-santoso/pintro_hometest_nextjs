import {NotificationItem} from "@/app/notifications/components/NotificationItem";

export default function NotificationList() {
  return (
    <div className="flex flex-col gap-2">
        <span className="px-4 font-bold text-sm">Follow Up Today</span>
        <NotificationItem/>
        <NotificationItem/>

        <span className="px-4 font-bold text-sm">Needs to be followed up soon</span>
        <NotificationItem/>
        <NotificationItem/>
    </div>
  )
}