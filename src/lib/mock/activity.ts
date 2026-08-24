import type { Activity, Comment, Notification } from "@/lib/types";

export const activities: Activity[] = [
  {
    id: "act-01",
    projectId: "vl-2026-001",
    kind: "file_added",
    title: "Nouveau fichier ajouté",
    detail: "Support_HOPS_REV-B.pdf",
    timeLabel: "Aujourd'hui, 14:32",
  },
  {
    id: "act-02",
    projectId: "vl-2026-001",
    kind: "comment",
    title: "Nouveau commentaire",
    detail: "Sur la mise en plan",
    timeLabel: "Aujourd'hui, 11:07",
  },
  {
    id: "act-03",
    projectId: "vl-2026-004",
    kind: "file_updated",
    title: "Fichier mis à jour",
    detail: "Platine_bridage_REV-B.pdf",
    timeLabel: "Hier, 16:45",
  },
  {
    id: "act-04",
    projectId: "vl-2026-001",
    kind: "step_validated",
    title: "Étape validée",
    detail: "Conception",
    timeLabel: "2 Juin, 10:12",
  },
  {
    id: "act-05",
    projectId: "vl-2025-018",
    kind: "status_changed",
    title: "Statut du projet modifié",
    detail: "Étude suspendue — attente fiche variateur",
    timeLabel: "2 Juin, 09:04",
  },
  {
    id: "act-06",
    projectId: "vl-2026-001",
    kind: "file_added",
    title: "Nouveau fichier ajouté",
    detail: "Note_de_calcul_charge_HOPS.pdf",
    timeLabel: "5 Juin, 17:20",
  },
];

export function activitiesByProject(projectId: string): Activity[] {
  return activities.filter((activity) => activity.projectId === projectId);
}

export const comments: Comment[] = [
  {
    id: "cmt-01",
    projectId: "vl-2026-001",
    author: "Thomas Dupont",
    initials: "TD",
    role: "CODA Audio France",
    message:
      "Peut-on augmenter l'entraxe des perçages de la platine haute pour rester compatible avec nos flight cases existants ?",
    timeLabel: "Aujourd'hui, 11:07",
  },
  {
    id: "cmt-02",
    projectId: "vl-2026-001",
    author: "Sofiane Assani",
    initials: "SA",
    role: "Vectorline — Bureau d'études",
    message:
      "Oui, l'entraxe passe à 120 mm sur la REV-B. La note de calcul est mise à jour en conséquence, la marge reste supérieure à 5x la charge nominale.",
    timeLabel: "Aujourd'hui, 13:58",
  },
  {
    id: "cmt-03",
    projectId: "vl-2026-004",
    author: "Claire Fontaine",
    initials: "CF",
    role: "Vectorline — Bureau d'études",
    message:
      "Les plans REV-B sont déposés dans l'espace documents, votre validation débloque le lancement du prototype.",
    timeLabel: "Hier, 16:50",
  },
];

export function commentsByProject(projectId: string): Comment[] {
  return comments.filter((comment) => comment.projectId === projectId);
}

export const notifications: Notification[] = [
  {
    id: "not-01",
    kind: "document",
    title: "Nouveau document disponible",
    detail: "Support_HOPS_REV-B.pdf a été déposé sur votre projet.",
    projectReference: "VL-2026-001",
    timeLabel: "Aujourd'hui, 14:32",
    read: false,
  },
  {
    id: "not-02",
    kind: "validation",
    title: "Validation demandée",
    detail: "Approbation des plans d'ensemble REV-B avant prototype.",
    projectReference: "VL-2026-004",
    timeLabel: "Aujourd'hui, 09:15",
    read: false,
  },
  {
    id: "not-03",
    kind: "comment",
    title: "Nouveau commentaire",
    detail: "Sofiane Assani a répondu sur la mise en plan.",
    projectReference: "VL-2026-001",
    timeLabel: "Aujourd'hui, 13:58",
    read: true,
  },
  {
    id: "not-04",
    kind: "revision",
    title: "Nouvelle révision déposée",
    detail: "Platine_bridage_REV-B.pdf remplace la REV-A.",
    projectReference: "VL-2026-004",
    timeLabel: "Hier, 16:45",
    read: true,
  },
  {
    id: "not-05",
    kind: "status",
    title: "Statut du projet mis à jour",
    detail: "Étude suspendue en attente de la fiche technique variateur.",
    projectReference: "VL-2025-018",
    timeLabel: "2 Juin, 09:04",
    read: true,
  },
];
