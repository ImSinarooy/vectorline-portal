"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { PageTitle } from "@/components/layout/PageTitle";
import { NewProjectModal } from "@/components/project/NewProjectModal";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { projectStatusLabel } from "@/lib/labels";
import type { Project, ProjectStatus } from "@/lib/types";

type Filter = "tous" | ProjectStatus;

const filters: Filter[] = [
  "tous",
  "en_cours",
  "en_attente_client",
  "bloque",
  "livre",
];

export function ProjectsView({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("tous");
  const [modalOpen, setModalOpen] = useState(false);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter = filter === "tous" || project.status === filter;
      const matchesQuery =
        needle.length === 0 ||
        [project.name, project.reference, project.customer]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesFilter && matchesQuery;
    });
  }, [projects, query, filter]);

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Mes projets"
        subtitle="Suivi de l'ensemble de vos études confiées à Vectorline."
        action={
          <Button
            variant="primary"
            onClick={() => setModalOpen(true)}
            icon={<Plus className="h-4 w-4" strokeWidth={2} />}
          >
            Nouveau projet
          </Button>
        }
      />

      <div className="flex items-center justify-between gap-6 rounded-card border border-line bg-white px-5 py-4 shadow-card">
        <div className="relative w-[340px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
            strokeWidth={1.75}
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher un projet, une référence, un client…"
            className="h-10 w-full rounded-control border border-line bg-white pl-9 pr-3 text-[13px] text-ink-900 placeholder:text-ink-400 focus:border-petrol-500 focus:outline-none focus:ring-2 focus:ring-petrol-500/15"
          />
        </div>

        <div className="flex items-center gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "h-9 rounded-full border px-4 text-[13px] transition-colors",
                filter === item
                  ? "border-navy-900 bg-navy-900 font-medium text-white"
                  : "border-line bg-white text-ink-700 hover:border-line-strong hover:bg-surface-muted",
              )}
            >
              {item === "tous" ? "Tous" : projectStatusLabel[item]}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-card border border-dashed border-line-strong bg-white px-6 py-16 text-center">
          <p className="text-[14px] font-medium text-ink-900">Aucun projet trouvé</p>
          <p className="mt-1 text-[13px] text-ink-500">
            Ajustez votre recherche ou réinitialisez les filtres.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      <NewProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
