"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ActivityItem } from "@/components/activity/ActivityItem";
import { DocumentRow } from "@/components/documents/DocumentRow";
import { ContactButton } from "@/components/layout/ContactButton";
import { ProjectHero } from "@/components/project/ProjectHero";
import { Timeline } from "@/components/project/Timeline";
import { CurrentStageCard } from "@/components/project/CurrentStageCard";
import { ValidationCard } from "@/components/validations/ValidationCard";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TextArea } from "@/components/ui/Field";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { cn } from "@/lib/cn";
import { projectStatusLabel, projectStatusTone } from "@/lib/labels";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type {
  Activity,
  Comment,
  Project,
  ProjectDocument,
  Validation,
  ValidationStatus,
} from "@/lib/types";

const tabs = [
  { id: "apercu", label: "Aperçu" },
  { id: "documents", label: "Documents" },
  { id: "activite", label: "Activité" },
  { id: "commentaires", label: "Commentaires" },
  { id: "validations", label: "Validations" },
] as const;

type TabId = (typeof tabs)[number]["id"];

interface ProjectDetailViewProps {
  project: Project;
  documents: ProjectDocument[];
  activities: Activity[];
  comments: Comment[];
  validations: Validation[];
}

export function ProjectDetailView({
  project,
  documents,
  activities,
  comments,
  validations,
}: ProjectDetailViewProps) {
  const [tab, setTab] = useState<TabId>("apercu");
  const [localComments, setLocalComments] = useState(comments);
  const [draft, setDraft] = useState("");
  const [validationStates, setValidationStates] = useState<
    Record<string, ValidationStatus>
  >(Object.fromEntries(validations.map((item) => [item.id, item.status])));

  const facts = [
    { label: "Client", value: project.customer },
    { label: "Référence", value: project.reference },
    { label: "Chargé d'affaires", value: project.manager },
    { label: "Démarrage", value: project.startedAt },
    { label: "Échéance", value: project.deadline ?? "À définir" },
    { label: "Dernière mise à jour", value: project.updatedAt },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <Link
          href="/projets"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-500 transition-colors hover:text-petrol-600"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          Retour aux projets
        </Link>
        <ContactButton />
      </div>

      <ProjectHero project={project} />

      <Card>
        <CardHeader
          title="Étapes du projet"
          action={
            <StatusBadge
              label={projectStatusLabel[project.status]}
              tone={projectStatusTone[project.status]}
            />
          }
        />
        <CardBody className="pb-8 pt-2">
          <Timeline steps={project.steps} />
        </CardBody>
      </Card>

      <div className="flex items-center gap-1 border-b border-line">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "relative h-11 px-4 text-[13px] font-medium transition-colors",
              tab === item.id
                ? "text-ink-900 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-petrol-600"
                : "text-ink-500 hover:text-ink-900",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "apercu" ? (
        <div className="grid grid-cols-3 items-start gap-6">
          <Card className="col-span-2">
            <CardHeader title="Aperçu du projet" />
            <CardBody>
              <p className="text-[14px] leading-[1.6] text-ink-700">
                {project.summary}
              </p>
              <dl className="mt-6 grid grid-cols-3 gap-x-6 gap-y-5 border-t border-line pt-6">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[12px] uppercase tracking-[0.06em] text-ink-500">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[14px] font-medium text-ink-900">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex items-center gap-3 rounded-control border border-line bg-surface-muted px-4 py-3.5">
                <UserAvatar initials={initials(project.manager)} />
                <div>
                  <p className="text-[13px] font-semibold text-ink-900">
                    {project.manager}
                  </p>
                  <p className="text-[12px] text-ink-500">{project.managerRole}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <CurrentStageCard project={project} />
        </div>
      ) : null}

      {tab === "documents" ? (
        <Card>
          <CardHeader title={`Documents (${documents.length})`} />
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[12px] uppercase tracking-[0.06em] text-ink-500">
                <th className="pb-3 pl-6 pr-4 font-medium">Fichier</th>
                <th className="px-4 pb-3 font-medium">Révision</th>
                <th className="px-4 pb-3 font-medium">Auteur</th>
                <th className="px-4 pb-3 font-medium">Date</th>
                <th className="px-4 pb-3 font-medium">Taille</th>
                <th className="pb-3 pl-4 pr-6" />
              </tr>
            </thead>
            <tbody>
              {documents.map((document) => (
                <DocumentRow
                  key={document.id}
                  document={document}
                  variant="detailed"
                />
              ))}
            </tbody>
          </table>
          <div className="h-3" />
        </Card>
      ) : null}

      {tab === "activite" ? (
        <Card>
          <CardHeader title="Activité du projet" />
          <CardBody>
            <ol>
              {activities.map((activity, index) => (
                <ActivityItem
                  key={activity.id}
                  activity={activity}
                  isLast={index === activities.length - 1}
                />
              ))}
            </ol>
          </CardBody>
        </Card>
      ) : null}

      {tab === "commentaires" ? (
        <Card>
          <CardHeader title="Commentaires" />
          <CardBody className="space-y-5">
            {localComments.map((comment) => (
              <article key={comment.id} className="flex gap-4">
                <UserAvatar initials={comment.initials} />
                <div className="flex-1 rounded-control border border-line bg-surface-muted px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-[13px] font-semibold text-ink-900">
                      {comment.author}
                      <span className="ml-2 font-normal text-ink-500">
                        {comment.role}
                      </span>
                    </p>
                    <span className="shrink-0 text-[12px] text-ink-400">
                      {comment.timeLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-700">
                    {comment.message}
                  </p>
                </div>
              </article>
            ))}

            <div className="border-t border-line pt-5">
              <TextArea
                rows={3}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ajouter un commentaire pour l'équipe Vectorline…"
              />
              <div className="mt-3 flex justify-end">
                <Button
                  variant="primary"
                  disabled={draft.trim().length === 0}
                  onClick={() => {
                    setLocalComments((previous) => [
                      ...previous,
                      {
                        id: `cmt-local-${previous.length + 1}`,
                        projectId: project.id,
                        author: "Thomas Dupont",
                        initials: "TD",
                        role: "CODA Audio France",
                        message: draft.trim(),
                        timeLabel: "À l'instant",
                      },
                    ]);
                    setDraft("");
                  }}
                >
                  Publier le commentaire
                </Button>
              </div>
            </div>
          </CardBody>
        </Card>
      ) : null}

      {tab === "validations" ? (
        <div className="grid grid-cols-2 gap-6">
          {validations.length === 0 ? (
            <Card className="col-span-2">
              <CardBody className="py-12 text-center">
                <p className="text-[14px] font-medium text-ink-900">
                  Aucune validation en cours
                </p>
                <p className="mt-1 text-[13px] text-ink-500">
                  Les demandes d&apos;approbation apparaîtront ici.
                </p>
              </CardBody>
            </Card>
          ) : (
            validations.map((validation) => (
              <ValidationCard
                key={validation.id}
                validation={validation}
                status={validationStates[validation.id]}
                onDecision={(status) =>
                  setValidationStates((previous) => ({
                    ...previous,
                    [validation.id]: status,
                  }))
                }
              />
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
