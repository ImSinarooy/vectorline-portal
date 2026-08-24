import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "vl-2026-001",
    name: "Support d'enceinte HOPS / APS",
    reference: "VL-2026-001",
    customer: "CODA Audio France",
    status: "en_cours",
    progress: 68,
    manager: "Sofiane Assani",
    managerRole: "Responsable bureau d'études",
    startedAt: "12 Mai 2026",
    updatedAt: "Aujourd'hui, 14:32",
    deadline: "12 Juillet 2026",
    summary:
      "Conception d'un support de suspension pour enceintes HOPS et APS : structure mécano-soudée, platine d'accroche réglable et validation par calcul de charge à 5x la charge nominale.",
    currentStageTitle: "Développement en cours",
    currentStageDescription:
      "Modélisation 3D et mise en plan détaillée. Préparation du prototype.",
    heroImage: "/brand/hero-support-coda.png",
    steps: [
      { id: "brief", label: "Brief", state: "completed", date: "12 Mai" },
      { id: "conception", label: "Conception", state: "completed", date: "22 Mai" },
      { id: "prototype", label: "Prototype", state: "current", date: "5 Juin" },
      {
        id: "validation",
        label: "Validation client",
        state: "upcoming",
        date: null,
      },
      { id: "essais", label: "Essais de charge", state: "upcoming", date: null },
      { id: "fabrication", label: "Fabrication", state: "upcoming", date: null },
      { id: "livraison", label: "Livraison", state: "upcoming", date: null },
    ],
    tasks: [
      { id: "t1", label: "Modélisation 3D", done: true },
      { id: "t2", label: "Mise en plan", done: true },
      { id: "t3", label: "Vérifications & calculs", done: true },
      { id: "t4", label: "Prototype", done: false },
      { id: "t5", label: "Tests & validation", done: false },
      { id: "t6", label: "Dossier de fabrication", done: false },
    ],
  },
  {
    id: "vl-2026-004",
    name: "Platine de bridage ligne d'assemblage",
    reference: "VL-2026-004",
    customer: "Mecalux Industrie",
    status: "en_attente_client",
    progress: 45,
    manager: "Claire Fontaine",
    managerRole: "Ingénieure conception mécanique",
    startedAt: "3 Juin 2026",
    updatedAt: "Hier, 16:45",
    deadline: "28 Août 2026",
    summary:
      "Étude d'une platine de bridage pneumatique pour poste d'assemblage automatisé, incluant l'interface robot et la reprise d'efforts.",
    currentStageTitle: "Validation client attendue",
    currentStageDescription:
      "Les plans d'ensemble REV-B sont en attente d'approbation avant lancement du prototype.",
    steps: [
      { id: "brief", label: "Brief", state: "completed", date: "3 Juin" },
      { id: "conception", label: "Conception", state: "completed", date: "18 Juin" },
      { id: "prototype", label: "Prototype", state: "upcoming", date: null },
      {
        id: "validation",
        label: "Validation client",
        state: "current",
        date: "2 Juillet",
      },
      { id: "essais", label: "Essais de charge", state: "upcoming", date: null },
      { id: "fabrication", label: "Fabrication", state: "upcoming", date: null },
      { id: "livraison", label: "Livraison", state: "upcoming", date: null },
    ],
    tasks: [
      { id: "t1", label: "Analyse du besoin", done: true },
      { id: "t2", label: "Modélisation 3D", done: true },
      { id: "t3", label: "Mise en plan REV-B", done: true },
      { id: "t4", label: "Validation client", done: false },
      { id: "t5", label: "Dossier de fabrication", done: false },
    ],
  },
  {
    id: "vl-2025-018",
    name: "Armoire électrique banc de test",
    reference: "VL-2025-018",
    customer: "Nexans Solutions",
    status: "bloque",
    progress: 32,
    manager: "Hugo Berthier",
    managerRole: "Ingénieur électricité industrielle",
    startedAt: "14 Avril 2026",
    updatedAt: "2 Juin 2026",
    deadline: "30 Septembre 2026",
    summary:
      "Conception de l'armoire de puissance et du schéma de commande d'un banc de test de câbles haute tension.",
    currentStageTitle: "Étude suspendue",
    currentStageDescription:
      "En attente de la fiche technique du variateur client pour figer le schéma de puissance.",
    steps: [
      { id: "brief", label: "Brief", state: "completed", date: "14 Avril" },
      { id: "conception", label: "Conception", state: "blocked", date: "2 Juin" },
      { id: "prototype", label: "Prototype", state: "upcoming", date: null },
      {
        id: "validation",
        label: "Validation client",
        state: "upcoming",
        date: null,
      },
      { id: "essais", label: "Essais de charge", state: "upcoming", date: null },
      { id: "fabrication", label: "Fabrication", state: "upcoming", date: null },
      { id: "livraison", label: "Livraison", state: "upcoming", date: null },
    ],
    tasks: [
      { id: "t1", label: "Bilan de puissance", done: true },
      { id: "t2", label: "Schéma unifilaire", done: true },
      { id: "t3", label: "Implantation armoire", done: false },
      { id: "t4", label: "Nomenclature", done: false },
    ],
  },
  {
    id: "vl-2025-011",
    name: "Chariot de manutention enceintes",
    reference: "VL-2025-011",
    customer: "CODA Audio France",
    status: "livre",
    progress: 100,
    manager: "Sofiane Assani",
    managerRole: "Responsable bureau d'études",
    startedAt: "9 Janvier 2026",
    updatedAt: "18 Avril 2026",
    deadline: "15 Avril 2026",
    summary:
      "Chariot de transport et de stockage pour six enceintes HOPS, incluant le dossier de fabrication complet.",
    currentStageTitle: "Projet livré",
    currentStageDescription:
      "Dossier de fabrication transmis et réceptionné par le client le 18 Avril 2026.",
    steps: [
      { id: "brief", label: "Brief", state: "completed", date: "9 Jan" },
      { id: "conception", label: "Conception", state: "completed", date: "27 Jan" },
      { id: "prototype", label: "Prototype", state: "completed", date: "16 Fév" },
      {
        id: "validation",
        label: "Validation client",
        state: "completed",
        date: "3 Mars",
      },
      { id: "essais", label: "Essais de charge", state: "completed", date: "21 Mars" },
      { id: "fabrication", label: "Fabrication", state: "completed", date: "9 Avril" },
      { id: "livraison", label: "Livraison", state: "completed", date: "18 Avril" },
    ],
    tasks: [
      { id: "t1", label: "Modélisation 3D", done: true },
      { id: "t2", label: "Mise en plan", done: true },
      { id: "t3", label: "Prototype", done: true },
      { id: "t4", label: "Dossier de fabrication", done: true },
    ],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export const featuredProject = projects[0];
