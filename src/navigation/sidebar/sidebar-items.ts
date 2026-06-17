import {
  Banknote,
  Calendar,
  ChartBar,
  Fingerprint,
  Forklift,
  Gauge,
  GraduationCap,
  Kanban,
  LayoutDashboard,
  ListTodo,
  Lock,
  type LucideIcon,
  Mail,
  MessageSquare,
  ReceiptText,
  ShoppingBag,
  SquareArrowUpRight,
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
        url: "/dashboard/ecommerce",
        icon: ShoppingBag,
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
      {
        title: "Autenticação",
        url: "/auth",
        icon: Fingerprint,
        subItems: [
          { title: "Entrar v1", url: "/auth/v1/login", newTab: true },
          { title: "Entrar v2", url: "/auth/v2/login", newTab: true },
          { title: "Cadastro v1", url: "/auth/v1/register", newTab: true },
          { title: "Cadastro v2", url: "/auth/v2/register", newTab: true },
        ],
      },
    ],
  },
  {
    id: 3,
    label: "Legado",
    items: [
      {
        title: "Painéis",
        url: "/dashboard/default-v1",
        subItems: [
          { title: "Visão geral V1", url: "/dashboard/default-v1" },
          { title: "CRM V1", url: "/dashboard/crm-v1" },
          { title: "Financeiro V1", url: "/dashboard/finance-v1" },
          { title: "Análises V1", url: "/dashboard/analytics-v1" },
        ],
      },
    ],
  },
  {
    id: 4,
    label: "Extras",
    items: [
      {
        title: "Outros",
        url: "/dashboard/coming-soon",
        icon: SquareArrowUpRight,
        comingSoon: true,
      },
    ],
  },
];
