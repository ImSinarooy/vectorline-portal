import { Boxes, Check } from "lucide-react";
import { Card, CardBody, CardFooterLink, CardHeader } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/types";

export function CurrentStageCard({ project }: { project: Project }) {
  const done = project.tasks.filter((task) => task.done).length;

  return (
    <Card>
      <CardHeader title="Avancement actuel" />
      <CardBody>
        <div className="flex gap-4 rounded-control bg-surface-muted p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-white text-petrol-600 shadow-card">
            <Boxes className="h-5 w-5" strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-ink-900">
              {project.currentStageTitle}
            </p>
            <p className="mt-1 text-[13px] leading-[1.5] text-ink-500">
              {project.currentStageDescription}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-[13px] text-ink-500">Tâches en cours</span>
          <span className="text-[13px] text-ink-500">
            {done} / {project.tasks.length} terminées
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-sunken">
          <div
            className="h-full rounded-full bg-petrol-600"
            style={{ width: `${(done / project.tasks.length) * 100}%` }}
          />
        </div>

        <ul className="mt-5 space-y-2.5">
          {project.tasks.map((task) => (
            <li key={task.id} className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border",
                  task.done
                    ? "border-petrol-700 bg-petrol-700 text-white"
                    : "border-line-strong bg-white",
                )}
              >
                {task.done ? (
                  <Check className="h-3 w-3" strokeWidth={3} />
                ) : null}
              </span>
              <span
                className={cn(
                  "text-[13px]",
                  task.done ? "text-ink-900" : "text-ink-500",
                )}
              >
                {task.label}
              </span>
            </li>
          ))}
        </ul>
      </CardBody>
      <CardFooterLink
        href={`/projets/${project.id}`}
        label="Voir le détail des tâches"
      />
    </Card>
  );
}
