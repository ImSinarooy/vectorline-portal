import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/app/projets/[id]/ProjectDetailView";
import { activitiesByProject, commentsByProject } from "@/lib/mock/activity";
import { documentsByProject } from "@/lib/mock/documents";
import { getProject, projects } from "@/lib/mock/projects";
import { validationsByProject } from "@/lib/mock/validations";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <ProjectDetailView
      project={project}
      documents={documentsByProject(project.id)}
      activities={activitiesByProject(project.id)}
      comments={commentsByProject(project.id)}
      validations={validationsByProject(project.id)}
    />
  );
}
