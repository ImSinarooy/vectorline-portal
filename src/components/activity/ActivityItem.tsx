import {
  CheckCircle2,
  MessageSquare,
  Package,
  RefreshCw,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Activity, ActivityKind } from "@/lib/types";

const icons: Record<ActivityKind, typeof Upload> = {
  file_added: Package,
  file_updated: Upload,
  comment: MessageSquare,
  step_validated: CheckCircle2,
  status_changed: RefreshCw,
};

interface ActivityItemProps {
  activity: Activity;
  isLast?: boolean;
}

export function ActivityItem({ activity, isLast = false }: ActivityItemProps) {
  const Icon = icons[activity.kind];

  return (
    <li className="relative flex gap-4 pb-5 last:pb-0">
      {!isLast ? (
        <span
          aria-hidden
          className="absolute left-[19px] top-10 h-[calc(100%-2rem)] w-px bg-line"
        />
      ) : null}
      <span
        className={cn(
          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white",
        )}
      >
        <Icon className="h-[18px] w-[18px] text-ink-700" strokeWidth={1.6} />
      </span>
      <div className="flex min-w-0 flex-1 items-start justify-between gap-4 pt-0.5">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold tracking-[-0.01em] text-ink-900">
            {activity.title}
          </p>
          <p className="mt-0.5 truncate text-[13px] text-ink-500">
            {activity.detail}
          </p>
        </div>
        <span className="shrink-0 text-[12px] text-ink-400">
          {activity.timeLabel}
        </span>
      </div>
    </li>
  );
}
