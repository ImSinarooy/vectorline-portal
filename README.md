# Vectorline — Espace client (prototype frontend)

Prototype interactif du portail client Vectorline (phase 1 : frontend uniquement,
données mock, aucun backend).

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS 3 (tokens centralisés dans `tailwind.config.ts`)
- lucide-react pour les icônes

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Structure

```
src/
  app/
    page.tsx                    Tableau de bord
    projets/                    Liste des projets + détail /projets/[id]
    documents/                  Fichiers (plans, STEP, DWG, DXF, STL, ZIP)
    validations/                Approbations client (état local)
    notifications/              Centre de notifications
    profil/                     Profil & paramètres
    factures/                   Factures
  components/
    layout/                     Sidebar, PageTitle, modale de contact
    project/                    ProjectHero, Timeline, ProjectCard, CurrentStageCard
    documents/                  DocumentRow, FileIcon
    activity/                   ActivityItem, NotificationItem
    validations/                ValidationCard
    ui/                         Button, Card, StatusBadge, ProgressIndicator, Modal, Field, UserAvatar
  lib/
    types.ts                    Modèle de données
    labels.ts                   Libellés et tonalités de statut
    navigation.ts               Navigation de la sidebar
    mock/                       Données de démonstration (projets, documents, activité, validations, utilisateur)
```

## Remplacement des données mock

Les pages ne lisent jamais les mocks directement dans les composants d'UI : les
`page.tsx` (composants serveur) importent depuis `src/lib/mock/*` et passent les
données typées aux vues. Brancher une API ou une base revient à remplacer ces
imports par des appels asynchrones, sans toucher aux composants.

## Design

Les tokens (couleurs pétrole/navy, rayons, ombres, espacements) sont définis dans
`tailwind.config.ts` et repris partout. Le logo et l'illustration technique de la
bannière sont extraits des maquettes fournies (`public/brand/`).
