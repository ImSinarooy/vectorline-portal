export type StepState = "completed" | "current" | "upcoming" | "blocked";

export type ProjectStatus =
  | "en_cours"
  | "en_attente_client"
  | "bloque"
  | "livre";

export type ValidationStatus = "en_attente" | "approuve" | "modification";

export type DocumentCategory =
  | "Plan mécanique"
  | "Modèle 3D"
  | "Note de calcul"
  | "Documentation"
  | "Livrable fabrication";

export type FileFormat = "pdf" | "dwg" | "dxf" | "step" | "stl" | "zip" | "ipt";

export interface ProjectStep {
  id: string;
  label: string;
  state: StepState;
  date: string | null;
  note?: string;
}

export interface Task {
  id: string;
  label: string;
  done: boolean;
}

export interface Project {
  id: string;
  name: string;
  reference: string;
  customer: string;
  status: ProjectStatus;
  progress: number;
  manager: string;
  managerRole: string;
  startedAt: string;
  updatedAt: string;
  deadline: string | null;
  summary: string;
  currentStageTitle: string;
  currentStageDescription: string;
  heroImage?: string;
  steps: ProjectStep[];
  tasks: Task[];
}

export interface ProjectDocument {
  id: string;
  projectId: string;
  name: string;
  format: FileFormat;
  revision: string;
  category: DocumentCategory;
  author: string;
  date: string;
  size: string;
  isNew?: boolean;
}

export interface Validation {
  id: string;
  projectId: string;
  title: string;
  description: string;
  documentName: string;
  requestedBy: string;
  requestedAt: string;
  dueAt: string;
  status: ValidationStatus;
}

export type ActivityKind =
  | "file_added"
  | "file_updated"
  | "comment"
  | "step_validated"
  | "status_changed";

export interface Activity {
  id: string;
  projectId: string;
  kind: ActivityKind;
  title: string;
  detail: string;
  timeLabel: string;
}

export interface Comment {
  id: string;
  projectId: string;
  author: string;
  initials: string;
  role: string;
  message: string;
  timeLabel: string;
}

export type NotificationKind =
  | "document"
  | "revision"
  | "validation"
  | "status"
  | "comment";

export interface Notification {
  id: string;
  kind: NotificationKind;
  title: string;
  detail: string;
  projectReference: string;
  timeLabel: string;
  read: boolean;
}

export interface Invoice {
  id: string;
  number: string;
  projectReference: string;
  amount: string;
  issuedAt: string;
  dueAt: string;
  status: "payee" | "en_attente" | "en_retard";
}

export interface CurrentUser {
  firstName: string;
  lastName: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  avatarInitials: string;
}
