"use client";

import {
  Bell,
  FileText,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Notification, NotificationKind } from "@/lib/types";

const icons: Record<NotificationKind, typeof Bell> = {
  document: FileText,
  revision: RefreshCw,
  validation: ShieldCheck,
  status: Bell,
  comment: MessageSquare,
};

interface NotificationItemProps {
  notification: Notification;
  onToggleRead?: (id: string) => void;
}

export function NotificationItem({
  notification,
  onToggleRead,
}: NotificationItemProps) {
  const Icon = icons[notification.kind];

  return (
    <li
      className={cn(
        "flex items-start gap-4 border-t border-line px-6 py-4 first:border-t-0",
        !notification.read && "bg-petrol-50",
      )}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white">
        <Icon className="h-[18px] w-[18px] text-ink-700" strokeWidth={1.6} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          {!notification.read ? (
            <span className="h-1.5 w-1.5 rounded-full bg-petrol-500" />
          ) : null}
          <p className="text-[13px] font-semibold tracking-[-0.01em] text-ink-900">
            {notification.title}
          </p>
        </div>
        <p className="mt-0.5 text-[13px] text-ink-500">{notification.detail}</p>
        <p className="mt-1.5 text-[12px] uppercase tracking-[0.06em] text-petrol-500">
          {notification.projectReference}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="text-[12px] text-ink-400">{notification.timeLabel}</span>
        {onToggleRead ? (
          <button
            type="button"
            onClick={() => onToggleRead(notification.id)}
            className="text-[12px] font-medium text-ink-500 transition-colors hover:text-petrol-500"
          >
            {notification.read ? "Marquer comme non lue" : "Marquer comme lue"}
          </button>
        ) : null}
      </div>
    </li>
  );
}
