import type {
  FileFormat,
  ProjectStatus,
  ValidationStatus,
} from "@/lib/types";

export type Tone = "neutral" | "info" | "success" | "warning" | "danger";

export const projectStatusLabel: Record<ProjectStatus, string> = {
  en_cours: "En cours",
  en_attente_client: "Attente client",
  bloque: "Bloqué",
  livre: "Livré",
};

export const projectStatusTone: Record<ProjectStatus, Tone> = {
  en_cours: "info",
  en_attente_client: "warning",
  bloque: "danger",
  livre: "success",
};

export const validationStatusLabel: Record<ValidationStatus, string> = {
  en_attente: "En attente",
  approuve: "Approuvé",
  modification: "Modification demandée",
};

export const validationStatusTone: Record<ValidationStatus, Tone> = {
  en_attente: "warning",
  approuve: "success",
  modification: "danger",
};

export const invoiceStatusLabel = {
  payee: "Payée",
  en_attente: "En attente",
  en_retard: "En retard",
} as const;

export const invoiceStatusTone = {
  payee: "success",
  en_attente: "warning",
  en_retard: "danger",
} as const;

export const fileFormatLabel: Record<FileFormat, string> = {
  pdf: "PDF",
  dwg: "DWG",
  dxf: "DXF",
  step: "STEP",
  stl: "STL",
  zip: "ZIP",
  ipt: "IPT",
};
