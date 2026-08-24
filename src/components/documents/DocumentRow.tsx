"use client";

import { Download, MoreVertical } from "lucide-react";
import { FileIcon } from "@/components/documents/FileIcon";
import { cn } from "@/lib/cn";
import type { ProjectDocument } from "@/lib/types";

interface DocumentRowProps {
  document: ProjectDocument;
  variant?: "compact" | "detailed";
  className?: string;
}

export function DocumentRow({
  document,
  variant = "compact",
  className,
}: DocumentRowProps) {
  if (variant === "compact") {
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded-control px-2 py-3 transition-colors hover:bg-surface-muted",
          className,
        )}
      >
        <FileIcon format={document.format} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-[13px] font-medium text-ink-900">
              {document.name}
            </p>
            {document.isNew ? (
              <span className="rounded-full bg-state-infoBg px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-petrol-600">
                Nouveau
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 text-[12px] text-ink-500">{document.date}</p>
        </div>
        <button
          type="button"
          aria-label={`Actions sur ${document.name}`}
          className="rounded-control p-1.5 text-ink-400 transition-colors hover:bg-surface-sunken hover:text-ink-700"
        >
          <MoreVertical className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    );
  }

  return (
    <tr className="border-t border-line transition-colors hover:bg-surface-muted">
      <td className="py-3.5 pl-6 pr-4">
        <div className="flex items-center gap-3">
          <FileIcon format={document.format} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate text-[13px] font-medium text-ink-900">
                {document.name}
              </p>
              {document.isNew ? (
                <span className="rounded-full bg-state-infoBg px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-petrol-600">
                  Nouveau
                </span>
              ) : null}
            </div>
            <p className="mt-0.5 text-[12px] text-ink-500">{document.category}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3.5 text-[13px] font-medium text-ink-700">
        {document.revision}
      </td>
      <td className="px-4 py-3.5 text-[13px] text-ink-700">{document.author}</td>
      <td className="px-4 py-3.5 text-[13px] text-ink-500">{document.date}</td>
      <td className="px-4 py-3.5 text-[13px] tabular-nums text-ink-500">
        {document.size}
      </td>
      <td className="py-3.5 pl-4 pr-6 text-right">
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            aria-label={`Télécharger ${document.name}`}
            className="rounded-control p-2 text-ink-500 transition-colors hover:bg-surface-sunken hover:text-ink-900"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label={`Actions sur ${document.name}`}
            className="rounded-control p-2 text-ink-400 transition-colors hover:bg-surface-sunken hover:text-ink-700"
          >
            <MoreVertical className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </td>
    </tr>
  );
}
