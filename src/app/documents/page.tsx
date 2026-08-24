import { DocumentsView } from "@/app/documents/DocumentsView";
import { documents } from "@/lib/mock/documents";
import { projects } from "@/lib/mock/projects";

export default function DocumentsPage() {
  return <DocumentsView documents={documents} projects={projects} />;
}
