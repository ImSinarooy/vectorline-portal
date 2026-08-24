import type { Invoice, Validation } from "@/lib/types";

export const validations: Validation[] = [
  {
    id: "val-01",
    projectId: "vl-2026-004",
    title: "Plans d'ensemble platine de bridage",
    description:
      "Validation des plans d'ensemble REV-B avant lancement de la fabrication du prototype.",
    documentName: "Platine_bridage_REV-B.pdf",
    requestedBy: "Claire Fontaine",
    requestedAt: "Hier, 16:45",
    dueAt: "4 Juillet 2026",
    status: "en_attente",
  },
  {
    id: "val-02",
    projectId: "vl-2026-001",
    title: "Mise en plan support HOPS REV-B",
    description:
      "Nouvel entraxe de perçage à 120 mm sur la platine haute, à confirmer avant usinage.",
    documentName: "Support_HOPS_REV-B.pdf",
    requestedBy: "Sofiane Assani",
    requestedAt: "Aujourd'hui, 14:32",
    dueAt: "30 Juin 2026",
    status: "en_attente",
  },
  {
    id: "val-03",
    projectId: "vl-2026-001",
    title: "Note de calcul de charge",
    description:
      "Vérification du coefficient de sécurité retenu (5x la charge nominale) pour la suspension.",
    documentName: "Note_de_calcul_charge_HOPS.pdf",
    requestedBy: "Claire Fontaine",
    requestedAt: "5 Juin 2026",
    dueAt: "20 Juin 2026",
    status: "en_attente",
  },
  {
    id: "val-04",
    projectId: "vl-2025-011",
    title: "Dossier de fabrication chariot HOPS",
    description: "Dossier complet transmis pour lancement en production.",
    documentName: "Chariot_HOPS_dossier_fabrication.zip",
    requestedBy: "Sofiane Assani",
    requestedAt: "9 Avril 2026",
    dueAt: "15 Avril 2026",
    status: "approuve",
  },
  {
    id: "val-05",
    projectId: "vl-2025-018",
    title: "Schéma de puissance banc de test",
    description:
      "Modification demandée : intégrer le variateur imposé par le client sur la ligne 3.",
    documentName: "Schema_puissance_banc_test.pdf",
    requestedBy: "Hugo Berthier",
    requestedAt: "2 Juin 2026",
    dueAt: "12 Juin 2026",
    status: "modification",
  },
];

export function validationsByProject(projectId: string): Validation[] {
  return validations.filter((validation) => validation.projectId === projectId);
}

export const invoices: Invoice[] = [
  {
    id: "inv-01",
    number: "FA-2026-0142",
    projectReference: "VL-2026-001",
    amount: "8 400,00 €",
    issuedAt: "1 Juin 2026",
    dueAt: "1 Juillet 2026",
    status: "en_attente",
  },
  {
    id: "inv-02",
    number: "FA-2026-0118",
    projectReference: "VL-2026-004",
    amount: "5 250,00 €",
    issuedAt: "12 Mai 2026",
    dueAt: "11 Juin 2026",
    status: "en_retard",
  },
  {
    id: "inv-03",
    number: "FA-2026-0067",
    projectReference: "VL-2025-011",
    amount: "12 900,00 €",
    issuedAt: "20 Avril 2026",
    dueAt: "20 Mai 2026",
    status: "payee",
  },
];
