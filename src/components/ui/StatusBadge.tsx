import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/labels";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-sunken text-ink-700 border-line",
  info: "bg-state-infoBg text-petrol-600 border-petrol-100",
  success: "bg-state-successBg text-state-success border-state-success/20",
  warning: "bg-state-warningBg text-state-warning border-state-warning/20",
  danger: "bg-state-dangerBg text-state-danger border-state-danger/20",
};

interface StatusBadgeProps {
  label: string;
  tone?: Tone;
  withDot?: boolean;
  className?: string;
}

export function StatusBadge({
  label,
  tone = "neutral",
  withDot = false,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em]",
        tones[tone],
        className,
      )}
    >
      {withDot ? (
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      ) : null}
      {label}
    </span>
  );
}
