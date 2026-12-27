import type { Permission } from "@puffinpal/permissions";

export type Tab =
  | "overview"
  | "clients"
  | "members"
  | "employees"
  | "workforce"
  | "attendance"
  | "leave"
  | "overtime"
  | "invoices"
  | "expenses"
  | "vendors"
  | "accounts-payable"
  | "retainers"
  | "payroll"
  | "payroll-automation"
  | "cash-flow"
  | "banking"
  | "reports"
  | "access"
  | "profile"
  | "password";
export const NAV: {
  key: Tab;
  label: string;
  sidebarLabel?: string;
  icon: string;
  permission: Permission;
}[] = [
  { key: "overview", label: "Overview", icon: "", permission: "profile:read" },
  { key: "clients", label: "Clients", icon: "◈", permission: "clients:read" },
  {
    key: "invoices",
    label: "Invoices",
    icon: "▤",
    permission: "invoices:read",
  },
  {
    key: "retainers",
    label: "Retainers",
    icon: "↻",
    permission: "retainers:read",
  },
  {
    key: "expenses",
    label: "Expenses",
    icon: "↗",
    permission: "expenses:read",
  },
  { key: "vendors", label: "Vendors", icon: "◉", permission: "vendors:read" },
  {
    key: "accounts-payable",
    label: "Accounts Payable",
    sidebarLabel: "Bills & payments",
    icon: "▧",
    permission: "accounts-payable:read",
  },
  {
    key: "cash-flow",
    label: "Cash Flow",
    sidebarLabel: "Forecast",
    icon: "≈",
    permission: "cash-flow:read",
  },
  {
    key: "banking",
    label: "Banking",
    sidebarLabel: "Accounts & reconciliation",
    icon: "▰",
    permission: "banking:read",
  },
  {
    key: "reports",
    label: "Reports",
    sidebarLabel: "Financial reports",
    icon: "▥",
    permission: "financial-reports:read",
  },
  {
    key: "payroll",
    label: "Payroll",
    sidebarLabel: "Pay runs",
    icon: "$",
    permission: "payroll:read",
  },
  {
    key: "payroll-automation",
    label: "Payroll automation",
    sidebarLabel: "Automation",
    icon: "↻",
    permission: "payroll:read",
  },
  { key: "employees", label: "Employees", icon: "♙", permission: "employees:read" },
  {
    key: "workforce",
    label: "Workforce",
    sidebarLabel: "Calendar & policies",
    icon: "▦",
    permission: "workforce:calendar:read",
  },
  { key: "attendance", label: "Attendance", icon: "◷", permission: "attendance:read" },
  { key: "leave", label: "Leave", icon: "◇", permission: "leave:read" },
  { key: "overtime", label: "Overtime", icon: "+", permission: "overtime:read" },
  { key: "members", label: "Team", icon: "♧", permission: "members:read" },
  {
    key: "profile",
    label: "Edit profile",
    icon: "",
    permission: "profile:read",
  },
  {
    key: "password",
    label: "Change password",
    icon: "",
    permission: "profile:read",
  },
  {
    key: "access",
    label: "My access",
    icon: "◎",
    permission: "profile:read",
  },
];
export type NavigationSection = "workspace" | "cash-flow" | "payroll" | "people" | "settings";
export const NAV_SECTIONS: {
  key: NavigationSection;
  label: string;
  sidebarLabel: string;
  tabs: Tab[];
}[] = [
  {
    key: "workspace",
    label: "Workspace",
    sidebarLabel: "Business",
    tabs: ["overview", "clients", "invoices", "retainers", "expenses"],
  },
  {
    key: "cash-flow",
    label: "Finance",
    sidebarLabel: "Financial management",
    tabs: ["cash-flow", "banking", "vendors", "accounts-payable", "reports"],
  },
  {
    key: "payroll",
    label: "Payroll",
    sidebarLabel: "Payroll",
    tabs: ["payroll", "payroll-automation"],
  },
  {
    key: "people",
    label: "People",
    sidebarLabel: "Workforce",
    tabs: ["employees", "workforce", "attendance", "leave", "overtime", "members"],
  },
  {
    key: "settings",
    label: "Settings",
    sidebarLabel: "Account",
    tabs: ["profile", "password", "access"],
  },
];

export function sectionForTab(tab: Tab, area?: string | null) {
  const requested = NAV_SECTIONS.find(
    (section) => section.key === area && section.tabs.includes(tab),
  );
  if (requested) return requested;
  return NAV_SECTIONS.find((section) => section.tabs.includes(tab))!;
}

export function tabHref(tab: Tab): string {
  if (tab === "overview") return "/";
  if (tab === "invoices") return "/invoices";
  return `/?section=${tab}`;
}

export function canAccessNavigationItem(tab: Tab, permissions: readonly Permission[]): boolean {
  const item = NAV.find((candidate) => candidate.key === tab);
  return Boolean(item && permissions.includes(item.permission));
}

export function visibleNavigationSections(permissions: readonly Permission[]) {
  return NAV_SECTIONS.filter((section) =>
    section.tabs.some((tab) => canAccessNavigationItem(tab, permissions)),
  );
}

export function resolveTab(
  pathname: string,
  section: string | null,
  fallback: Tab = "overview",
): Tab {
  if (pathname === "/invoices" || pathname === "/invoices/new") return "invoices";
  return NAV.some((item) => item.key === section) ? (section as Tab) : fallback;
}

export const DESCRIPTION: Record<Tab, string> = {
  overview: "A clear starting point for your business.",
  profile: "Keep your personal information up to date.",
  password: "Update the password you use to sign in.",
  clients: "The people and businesses you work with.",
  members: "The right people. The right permissions.",
  employees: "Your employee directory and compensation history.",
  workforce: "Schedules, holidays, policies, and your shared workforce calendar.",
  attendance: "Track workdays, hours, and trusted check-ins.",
  leave: "Manage leave requests, approvals, and balances.",
  overtime: "Review requested and approved overtime.",
  invoices: "Your organization’s invoice records.",
  expenses: "Keep an eye on your business spending.",
  vendors: "Manage suppliers, terms, and outstanding balances.",
  "accounts-payable": "Approve vendor bills and track every settlement.",
  retainers: "Your recurring client relationships.",
  payroll: "Calculate, approve, and pay your team with an auditable workflow.",
  "payroll-automation": "Schedule payroll drafts and manage statutory calculation rules.",
  "cash-flow": "Plan expected cash movement from your existing financial records.",
  banking: "Import statements, reconcile payments, and prepare payroll payment batches.",
  reports: "Understand revenue, costs, profitability, receivables, and cash movement.",
  access: "Your account and permissions in this organization.",
};
