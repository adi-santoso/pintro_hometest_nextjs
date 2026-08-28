import Navbar from "@/app/notifications/components/Navbar";
import NotificationsView from "@/app/notifications/components/NotificationsView";


export default function Notifications() {

    return (
        <main className="flex min-h-screen gap-4 flex-col">
            <Navbar/>

            <NotificationsView/>
        </main>
    );
}
