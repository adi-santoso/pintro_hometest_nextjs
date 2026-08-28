import NotificationList from "@/app/notifications/components/NotificationList";
import {ButtonFilter} from "@/app/notifications/components/ButtonFilter";
import Tabs from "@/app/notifications/components/Tabs";


export default function NotificationsView() {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold">Notifications</h1>

            <div className="bg-white rounded-lg flex flex-col gap-4 pb-4">
                <Tabs/>
                <div className="px-4">
                    <ButtonFilter/>
                </div>
                <NotificationList/>
            </div>
        </div>
    );
}