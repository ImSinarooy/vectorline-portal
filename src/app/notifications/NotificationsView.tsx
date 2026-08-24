"use client";

import { useState } from "react";
import { CheckCheck } from "lucide-react";
import { NotificationItem } from "@/components/activity/NotificationItem";
import { PageTitle } from "@/components/layout/PageTitle";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Notification } from "@/lib/types";

export function NotificationsView({
  notifications,
}: {
  notifications: Notification[];
}) {
  const [items, setItems] = useState(notifications);
  const unread = items.filter((item) => !item.read).length;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Notifications"
        subtitle={
          unread > 0
            ? `${unread} notification${unread > 1 ? "s" : ""} non lue${unread > 1 ? "s" : ""}.`
            : "Vous êtes à jour."
        }
        action={
          <Button
            onClick={() =>
              setItems((previous) =>
                previous.map((item) => ({ ...item, read: true })),
              )
            }
            icon={<CheckCheck className="h-4 w-4" strokeWidth={1.75} />}
            disabled={unread === 0}
          >
            Tout marquer comme lu
          </Button>
        }
      />

      <Card>
        <ul>
          {items.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onToggleRead={(id) =>
                setItems((previous) =>
                  previous.map((item) =>
                    item.id === id ? { ...item, read: !item.read } : item,
                  ),
                )
              }
            />
          ))}
        </ul>
      </Card>
    </div>
  );
}
