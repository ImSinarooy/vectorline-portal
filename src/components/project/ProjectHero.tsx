import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { ProgressIndicator } from "@/components/ui/ProgressIndicator";
import { projectStatusLabel } from "@/lib/labels";
import type { Project } from "@/lib/types";

interface ProjectHeroProps {
  project: Project;
  href?: string;
}

export function ProjectHero({ project, href }: ProjectHeroProps) {
  const content = (
    <div className="relative overflow-hidden rounded-card bg-navy-950">
      {project.heroImage ? (
        <>
          <Image
            src={project.heroImage}
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover object-right"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/95 to-navy-950/10"
          />
        </>
      ) : null}

      <div className="relative flex flex-col gap-5 px-8 py-8">
        <span className="inline-flex items-center gap-2.5 text-[13px] text-white/85">
          <span className="h-2 w-2 rounded-full bg-petrol-500" />
          {projectStatusLabel[project.status]}
        </span>

        <div>
          <h2 className="text-[30px] font-bold leading-tight tracking-[-0.025em] text-white">
            {project.name}
          </h2>
          <p className="mt-1.5 text-[14px] font-medium text-petrol-400">
            Réf. {project.reference}
          </p>
        </div>

        <ProgressIndicator
          value={project.progress}
          label="Avancement global"
          variant="dark"
          className="max-w-[470px]"
        />

        <p className="inline-flex items-center gap-2.5 text-[13px] text-white/80">
          <CalendarDays className="h-4 w-4 text-white/60" strokeWidth={1.75} />
          {project.deadline
            ? `Date de livraison estimée : ${project.deadline}`
            : "Date de livraison à définir"}
        </p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <Link href={href} className="block transition-opacity hover:opacity-95">
      {content}
    </Link>
  );
}
