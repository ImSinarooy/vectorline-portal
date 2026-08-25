import { cn } from "@/lib/cn";

interface UserAvatarProps {
  initials: string;
  size?: "sm" | "md";
  variant?: "light" | "dark";
  className?: string;
}

export function UserAvatar({
  initials,
  size = "md",
  variant = "light",
  className,
}: UserAvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-[0.02em]",
        size === "sm" ? "h-8 w-8 text-[11px]" : "h-10 w-10 text-[13px]",
        variant === "dark"
          ? "bg-white/10 text-white"
          : "bg-petrol-100 text-petrol-600",
        className,
      )}
    >
      {initials}
    </span>
  );
}
