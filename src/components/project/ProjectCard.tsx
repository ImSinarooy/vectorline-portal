import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { ProgressIndicator } from "@/components/ui/ProgressIndicator";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { projectStatusLabel, projectStatusTone } from "@/lib/labels";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projets/${project.id}`}
      className="group flex flex-col rounded-card border border-line bg-white p-5 shadow-card transition-colors hover:border-line-strong"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-petrol-500">
            {project.reference}
          </p>
          <h3 className="mt-1.5 text-[16px] font-semibold tracking-[-0.01em] text-ink-900">
            {project.name}
          </h3>
          <p className="mt-1 text-[13px] text-ink-500">{project.customer}</p>
        </div>
        <StatusBadge
          label={projectStatusLabel[project.status]}
          tone={projectStatusTone[project.status]}
        />
      </div>

      <ProgressIndicator
        value={project.progress}
        label="Avancement"
        className="mt-6"
      />

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[12px] text-ink-500">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.75} />
          {project.deadline ? `Échéance ${project.deadline}` : "Sans échéance"}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-ink-700 transition-colors group-hover:text-petrol-500">
          Ouvrir
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </span>
      </div>
    </Link>
  );
}
