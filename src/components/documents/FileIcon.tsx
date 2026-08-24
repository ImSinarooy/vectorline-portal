import { Box, FileText, Layers, Package } from "lucide-react";
import { cn } from "@/lib/cn";
import type { FileFormat } from "@/lib/types";

const config: Record<
  FileFormat,
  { icon: typeof FileText; className: string }
> = {
  pdf: { icon: FileText, className: "bg-state-dangerBg text-state-danger" },
  dwg: { icon: Layers, className: "bg-state-infoBg text-petrol-600" },
  dxf: { icon: Layers, className: "bg-state-infoBg text-petrol-600" },
  step: { icon: Box, className: "bg-surface-sunken text-ink-700" },
  stl: { icon: Box, className: "bg-surface-sunken text-ink-700" },
  ipt: { icon: Box, className: "bg-surface-sunken text-ink-700" },
  zip: { icon: Package, className: "bg-state-warningBg text-state-warning" },
};

export function FileIcon({
  format,
  className,
}: {
  format: FileFormat;
  className?: string;
}) {
  const { icon: Icon, className: tone } = config[format];
  return (
    <span
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-control",
        tone,
        className,
      )}
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
    </span>
  );
}
