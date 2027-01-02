export const TEAM_MEMBERS: {
  initials: string;
  name: string;
  role: string;
  avatarClassName: string;
  roleClassName: string;
}[] = [
  {
    initials: "AK",
    name: "Asha K.",
    role: "Admin",
    avatarClassName: "bg-grape",
    roleClassName: "bg-primary-soft text-primary-text",
  },
  {
    initials: "MS",
    name: "Manoj S.",
    role: "Finance viewer",
    avatarClassName: "bg-coral",
    roleClassName: "bg-mint-soft text-mint-text",
  },
  {
    initials: "JT",
    name: "Jia T.",
    role: "Project manager",
    avatarClassName: "bg-primary",
    roleClassName: "bg-grape-soft text-grape-text",
  },
];

export const ORGANIZATIONS = [
  { name: "Harbor & Co.", className: "top-4.25 left-16.5 -rotate-5" },
  { name: "Northwind Studio", className: "top-33.5 left-1.5 rotate-3" },
];

export const ORGANIZATION_AREAS = ["Invoices", "Payroll", "People"];
