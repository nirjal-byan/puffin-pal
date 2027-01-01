import type { PillColor } from "@/components/pill";

export const HERO_STATS = [
  { label: "Invoiced revenue", shortLabel: "Revenue", value: "$48,200" },
  { label: "Payments received", shortLabel: "Received", value: "$36,750" },
  { label: "Cash outflows", shortLabel: "Outflows", value: "$21,480" },
  { label: "Net cash flow", shortLabel: "Net cash", value: "$15,270" },
];

export const DASHBOARD_NAV = [
  { label: "Overview", icon: "/svgs/hero/nav-overview.svg" },
  { label: "Clients", icon: "/svgs/hero/nav-clients.svg" },
  { label: "Invoices", icon: "/svgs/hero/nav-invoices.svg" },
  { label: "Retainers", icon: "/svgs/hero/nav-retainers.svg" },
  { label: "Expenses", icon: "/svgs/hero/nav-expenses.svg" },
  { label: "Payroll", icon: "/svgs/hero/nav-payroll.svg" },
  { label: "Leave", icon: "/svgs/hero/nav-leave.svg" },
];

export const CASH_FLOW_BARS = [
  { period: 1, inflow: 90, outflow: 60 },
  { period: 2, inflow: 130, outflow: 80 },
  { period: 3, inflow: 110, outflow: 95 },
  { period: 4, inflow: 170, outflow: 90 },
  { period: 5, inflow: 150, outflow: 100 },
  { period: 6, inflow: 200, outflow: 110 },
  { period: 7, inflow: 180, outflow: 120 },
  { period: 8, inflow: 220, outflow: 130 },
];

export const ATTENTION_ITEMS: { label: string; color: PillColor }[] = [
  { label: "2 invoices overdue", color: "coral" },
  { label: "3 bills to approve", color: "sun" },
  { label: "1 leave request", color: "grape" },
  { label: "Pay run ready", color: "blue" },
];

export const HERO_CHIPS = [
  {
    title: "Invoice paid",
    description: "$2,400",
    icon: "/svgs/hero/chip-invoice.svg",
    position: "top-60 left-14 [animation-delay:0s]!",
  },
  {
    title: "Leave approved",
    description: "2 days",
    icon: "/svgs/hero/chip-leave.svg",
    position: "top-100 left-14 [animation-delay:-1.6s]!",
  },
  {
    title: "Payroll finalized",
    description: "Payslips ready",
    icon: "/svgs/hero/chip-payroll.svg",
    position: "top-60 right-14 [animation-delay:-3.1s]!",
  },
  {
    title: "Expense approved",
    description: "Shows in reports",
    icon: "/svgs/hero/chip-expense.svg",
    position: "top-100 right-14 [animation-delay:-4.2s]!",
  },
];

export const HERO_DOTS = [
  {
    icon: "/svgs/hero/dot-coral.svg",
    size: 18,
    position: "top-[190px] left-[16%] [animation-delay:-0.8s]!",
  },
  {
    icon: "/svgs/hero/dot-sun.svg",
    size: 28,
    position: "top-[150px] left-[82.6%] [animation-delay:-2.4s]!",
  },
  {
    icon: "/svgs/hero/dot-mint.svg",
    size: 26,
    position: "top-[520px] left-[21.5%] [animation-delay:-3.7s]!",
  },
  {
    icon: "/svgs/hero/dot-grape.svg",
    size: 16,
    position: "top-[530px] left-[77%] [animation-delay:-1.2s]!",
  },
];

export const DESKTOP_MENU_ITEMS = ["File", "Edit", "View", "Go", "Window", "Help"];
