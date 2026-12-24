import {
  Banknote,
  Calendar,
  ChartBar,
  Forklift,
  Gauge,
  GraduationCap,
  Headset,
  Kanban,
  LayoutDashboard,
  ListTodo,
  Lock,
  type LucideIcon,
  Mail,
  MessageSquare,
  ReceiptText,
  ShoppingBag,
  Tag,
  TriangleAlert,
  Users,
} from "lucide-react";

export interface NavSubItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  comingSoon?: boolean;
  newTab?: boolean;
  isNew?: boolean;
}

export interface NavMainItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  subItems?: NavSubItem[];
  comingSoon?: boolean;
  newTab?: boolean;
  isNew?: boolean;
}

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "Painéis",
    items: [
      {
        title: "Visão geral",
        url: "/dashboard/default",
        icon: LayoutDashboard,
      },
      {
        title: "CRM",
        url: "/dashboard/crm",
        icon: ChartBar,
      },
      {
        title: "Financeiro",
        url: "/dashboard/finance",
        icon: Banknote,
      },
      {
        title: "Análises",
        url: "/dashboard/analytics",
        icon: Gauge,
      },
      {
        title: "Produtividade",
        url: "/dashboard/productivity",
        icon: ListTodo,
      },
      {
        title: "Produtos",
        url: "/dashboard/products",
        icon: ShoppingBag,
      },
      {
        title: "Ofertas",
        url: "/dashboard/offers",
        icon: Tag,
      },
      {
        title: "Incidentes",
        url: "/dashboard/incidents",
        icon: TriangleAlert,
      },
      {
        title: "Contato",
        url: "/dashboard/contact",
        icon: Headset,
      },
      {
        title: "Academia",
        url: "/dashboard/academy",
        icon: GraduationCap,
        isNew: true,
      },
      {
        title: "Operações",
        url: "/dashboard/logistics",
        icon: Forklift,
      },
    ],
  },
  {
    id: 2,
    label: "Páginas",
    items: [
      {
        title: "E-mail",
        url: "/dashboard/mail",
        icon: Mail,
      },
      {
        title: "Chat",
        url: "/dashboard/chat",
        icon: MessageSquare,
      },
      {
        title: "Calendário",
        url: "/dashboard/calendar",
        icon: Calendar,
      },
      {
        title: "Kanban",
        url: "/dashboard/kanban",
        icon: Kanban,
      },
      {
        title: "Faturas",
        url: "/dashboard/invoice",
        icon: ReceiptText,
      },
      {
        title: "Usuários",
        url: "/dashboard/users",
        icon: Users,
      },
      {
        title: "Permissões",
        url: "/dashboard/roles",
        icon: Lock,
      },
    ],
  },
];
