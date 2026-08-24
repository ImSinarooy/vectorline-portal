import {
  Bell,
  CheckSquare,
  FileText,
  FolderClosed,
  LayoutDashboard,
  Receipt,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

export const mainNavigation: NavItem[] = [
  { href: "/", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/projets", label: "Mes projets", icon: FolderClosed },
  { href: "/validations", label: "Validations", icon: CheckSquare, badge: 3 },
  { href: "/documents", label: "Fichiers", icon: FileText },
  { href: "/notifications", label: "Notifications", icon: Bell, badge: 2 },
  { href: "/factures", label: "Factures", icon: Receipt },
];
