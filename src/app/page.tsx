import Link from "next/link";
import { AlertTriangle, ChevronRight, Clock3 } from "lucide-react";
import { ActivityItem } from "@/components/activity/ActivityItem";
import { DocumentRow } from "@/components/documents/DocumentRow";
import { ContactButton } from "@/components/layout/ContactButton";
import { PageTitle } from "@/components/layout/PageTitle";
import { CurrentStageCard } from "@/components/project/CurrentStageCard";
import { ProjectHero } from "@/components/project/ProjectHero";
import { Timeline } from "@/components/project/Timeline";
import { Card, CardBody, CardFooterLink, CardHeader } from "@/components/ui/Card";
import { ProgressIndicator } from "@/components/ui/ProgressIndicator";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SendMessageButton } from "@/components/layout/SendMessageButton";
import { activities } from "@/lib/mock/activity";
import { documents } from "@/lib/mock/documents";
import { featuredProject, projects } from "@/lib/mock/projects";
import { validations } from "@/lib/mock/validations";
import { currentUser } from "@/lib/mock/user";
import { projectStatusLabel, projectStatusTone } from "@/lib/labels";

export default function DashboardPage() {
  const attention = projects.filter(
    (project) => project.status === "bloque" || project.status === "en_attente_client",
  );
  const pending = validations.filter(
    (validation) => validation.status === "en_attente",
  );
  const recentDocuments = documents.slice(0, 4);
  const recentActivities = activities.slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title={`Bonjour ${currentUser.firstName},`}
        subtitle="Voici l'avancement de vos projets."
        action={<ContactButton />}
      />

      <ProjectHero
        project={featuredProject}
        href={`/projets/${featuredProject.id}`}
      />

      <Card>
        <CardHeader title="Étapes du projet" />
        <CardBody className="pb-8 pt-2">
          <Timeline steps={featuredProject.steps} numbered />
        </CardBody>
      </Card>

      <div className="grid grid-cols-3 gap-6">
        <CurrentStageCard project={featuredProject} />

        <Card>
          <CardHeader title="Dernières activités" />
          <CardBody>
            <ol>
              {recentActivities.map((activity, index) => (
                <ActivityItem
                  key={activity.id}
                  activity={activity}
                  isLast={index === recentActivities.length - 1}
                />
              ))}
            </ol>
          </CardBody>
          <CardFooterLink href="/notifications" label="Voir toute l'activité" />
        </Card>

        <Card>
          <CardHeader title="Documents" />
          <CardBody className="px-4">
            {recentDocuments.map((document) => (
              <DocumentRow key={document.id} document={document} />
            ))}
          </CardBody>
          <CardFooterLink href="/documents" label="Voir tous les fichiers" />
        </Card>
      </div>

      <div className="grid grid-cols-2 items-start gap-6">
        <Card>
          <CardHeader title="Projets nécessitant votre attention" />
          <CardBody className="space-y-3">
            {attention.map((project) => (
              <Link
                key={project.id}
                href={`/projets/${project.id}`}
                className="flex items-center gap-4 rounded-control border border-line px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-surface-muted"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-state-warningBg text-state-warning">
                  <AlertTriangle className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-ink-900">
                    {project.name}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-ink-500">
                    {project.reference} · {project.currentStageTitle}
                  </span>
                </span>
                <StatusBadge
                  label={projectStatusLabel[project.status]}
                  tone={projectStatusTone[project.status]}
                />
                <ChevronRight className="h-4 w-4 text-ink-400" strokeWidth={1.75} />
              </Link>
            ))}
          </CardBody>
          <CardFooterLink href="/projets" label="Voir tous les projets" />
        </Card>

        <Card>
          <CardHeader title="Validations en attente" />
          <CardBody className="space-y-3">
            {pending.map((validation) => (
              <Link
                key={validation.id}
                href="/validations"
                className="flex items-center gap-4 rounded-control border border-line px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-surface-muted"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-state-infoBg text-petrol-600">
                  <Clock3 className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-ink-900">
                    {validation.title}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-ink-500">
                    {validation.documentName} · échéance {validation.dueAt}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 text-ink-400" strokeWidth={1.75} />
              </Link>
            ))}
          </CardBody>
          <CardFooterLink href="/validations" label="Traiter les validations" />
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between px-8 py-7">
          <div>
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-ink-900">
              Besoin d&apos;un échange ?
            </h2>
            <p className="mt-1 text-[13px] text-ink-500">
              Notre équipe est disponible pour répondre à vos questions ou
              échanger sur votre projet.
            </p>
          </div>
          <SendMessageButton />
        </div>
      </Card>

      <h2 className="mt-2 text-[17px] font-semibold tracking-[-0.015em] text-ink-900">
        Autres projets en cours
      </h2>
      <div className="grid grid-cols-3 gap-6">
        {projects.slice(1).map((project) => (
          <Card key={project.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-petrol-500">
                  {project.reference}
                </p>
                <Link
                  href={`/projets/${project.id}`}
                  className="mt-1.5 block text-[15px] font-semibold tracking-[-0.01em] text-ink-900 hover:text-petrol-600"
                >
                  {project.name}
                </Link>
              </div>
              <StatusBadge
                label={projectStatusLabel[project.status]}
                tone={projectStatusTone[project.status]}
              />
            </div>
            <ProgressIndicator
              value={project.progress}
              label="Avancement"
              className="mt-5"
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
