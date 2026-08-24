"use client";

import { useMemo, useState } from "react";
import { Search, Upload } from "lucide-react";
import { DocumentRow } from "@/components/documents/DocumentRow";
import { PageTitle } from "@/components/layout/PageTitle";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";
import { fileFormatLabel } from "@/lib/labels";
import type { FileFormat, Project, ProjectDocument } from "@/lib/types";

const formats: Array<FileFormat | "tous"> = [
  "tous",
  "pdf",
  "dwg",
  "dxf",
  "step",
  "stl",
  "zip",
];

interface DocumentsViewProps {
  documents: ProjectDocument[];
  projects: Project[];
}

export function DocumentsView({ documents, projects }: DocumentsViewProps) {
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState<FileFormat | "tous">("tous");
  const [projectId, setProjectId] = useState("tous");
  const [uploadOpen, setUploadOpen] = useState(false);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return documents.filter((document) => {
      const matchesFormat = format === "tous" || document.format === format;
      const matchesProject =
        projectId === "tous" || document.projectId === projectId;
      const matchesQuery =
        needle.length === 0 ||
        [document.name, document.category, document.author]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesFormat && matchesProject && matchesQuery;
    });
  }, [documents, query, format, projectId]);

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Fichiers"
        subtitle="Plans, modèles 3D et livrables de fabrication de vos projets."
        action={
          <Button
            variant="primary"
            onClick={() => setUploadOpen(true)}
            icon={<Upload className="h-4 w-4" strokeWidth={1.75} />}
          >
            Déposer un fichier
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
            placeholder="Rechercher un fichier, une catégorie, un auteur…"
            className="h-10 w-full rounded-control border border-line bg-white pl-9 pr-3 text-[13px] text-ink-900 placeholder:text-ink-400 focus:border-petrol-500 focus:outline-none focus:ring-2 focus:ring-petrol-500/15"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={projectId}
            onChange={(event) => setProjectId(event.target.value)}
            className="h-9 rounded-control border border-line bg-white px-3 text-[13px] text-ink-700 focus:border-petrol-500 focus:outline-none"
          >
            <option value="tous">Tous les projets</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.reference}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            {formats.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFormat(item)}
                className={cn(
                  "h-9 rounded-full border px-3.5 text-[12px] font-medium uppercase tracking-[0.04em] transition-colors",
                  format === item
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-line bg-white text-ink-700 hover:border-line-strong hover:bg-surface-muted",
                )}
              >
                {item === "tous" ? "Tous" : fileFormatLabel[item]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Card>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="text-[12px] uppercase tracking-[0.06em] text-ink-500">
              <th className="py-4 pl-6 pr-4 font-medium">Fichier</th>
              <th className="px-4 py-4 font-medium">Révision</th>
              <th className="px-4 py-4 font-medium">Auteur</th>
              <th className="px-4 py-4 font-medium">Date</th>
              <th className="px-4 py-4 font-medium">Taille</th>
              <th className="py-4 pl-4 pr-6" />
            </tr>
          </thead>
          <tbody>
            {visible.map((document) => (
              <DocumentRow
                key={document.id}
                document={document}
                variant="detailed"
              />
            ))}
          </tbody>
        </table>
        {visible.length === 0 ? (
          <p className="border-t border-line px-6 py-12 text-center text-[13px] text-ink-500">
            Aucun fichier ne correspond à votre recherche.
          </p>
        ) : null}
        <div className="h-2" />
      </Card>

      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Déposer un fichier"
        description="Formats acceptés : PDF, DWG, DXF, STEP, STL, ZIP (max. 200 Mo)."
        footer={
          <>
            <Button variant="ghost" onClick={() => setUploadOpen(false)}>
              Annuler
            </Button>
            <Button variant="primary" onClick={() => setUploadOpen(false)}>
              Déposer
            </Button>
          </>
        }
      >
        <div className="rounded-control border border-dashed border-line-strong bg-surface-muted px-6 py-12 text-center">
          <Upload className="mx-auto h-6 w-6 text-ink-400" strokeWidth={1.5} />
          <p className="mt-3 text-[13px] font-medium text-ink-900">
            Glissez vos fichiers ici
          </p>
          <p className="mt-1 text-[12px] text-ink-500">
            Le stockage réel sera branché lors de la phase suivante.
          </p>
        </div>
      </Modal>
    </div>
  );
}
