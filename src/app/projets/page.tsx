import { ProjectsView } from "@/app/projets/ProjectsView";
import { projects } from "@/lib/mock/projects";

export default function ProjectsPage() {
  return <ProjectsView projects={projects} />;
}
