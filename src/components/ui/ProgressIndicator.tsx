import { cn } from "@/lib/cn";

interface ProgressIndicatorProps {
  value: number;
  label?: string;
  variant?: "light" | "dark";
  showValue?: boolean;
  className?: string;
}

export function ProgressIndicator({
  value,
  label,
  variant = "light",
  showValue = true,
  className,
}: ProgressIndicatorProps) {
  const isDark = variant === "dark";

  return (
    <div className={cn("w-full", className)}>
      {label || showValue ? (
        <div className="mb-2 flex items-baseline justify-between">
          {label ? (
            <span
              className={cn(
                "text-[13px]",
                isDark ? "text-white/80" : "text-ink-500",
              )}
            >
              {label}
            </span>
          ) : null}
          {showValue ? (
            <span
              className={cn(
                "text-[13px] font-semibold tabular-nums",
                isDark ? "text-white" : "text-ink-900",
              )}
            >
              {value}%
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        className={cn(
          "h-1.5 w-full overflow-hidden rounded-full",
          isDark ? "bg-white/12" : "bg-surface-sunken",
        )}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={cn(
            "h-full rounded-full",
            isDark ? "bg-petrol-500" : "bg-petrol-600",
          )}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
