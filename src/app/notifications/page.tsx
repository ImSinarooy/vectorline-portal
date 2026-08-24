import { NotificationsView } from "@/app/notifications/NotificationsView";
import { notifications } from "@/lib/mock/activity";

export default function NotificationsPage() {
  return <NotificationsView notifications={notifications} />;
}
