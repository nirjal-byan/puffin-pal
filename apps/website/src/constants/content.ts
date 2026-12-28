import {
  BarChart3,
  CreditCard,
  FileText,
  Receipt,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#trust", label: "Security" },
  { href: "#faq", label: "FAQ" },
];

export const FEATURES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: FileText,
    title: "Invoicing",
    description:
      "Draft, issue and download invoices, record partial or full payments, and schedule recurring billing.",
  },
  {
    icon: CreditCard,
    title: "Bills and vendors",
    description:
      "Capture multi-line bills with attachments, route them for approval and follow balances and aging.",
  },
  {
    icon: Receipt,
    title: "Expenses",
    description:
      "Collect receipts, approve claims and keep a clear history of how each was settled.",
  },
  {
    icon: BarChart3,
    title: "Reports and cash flow",
    description:
      "Export financial reports, forecast cash flow and reconcile imported bank transactions.",
  },
  {
    icon: Users,
    title: "Team and time",
    description: "Manage employees, departments, salaries, attendance, leave and overtime.",
  },
  {
    icon: Wallet,
    title: "Payroll",
    description:
      "Run fixed-salary payroll with configured deductions, separate approval and downloadable payslips.",
  },
];

export const STEPS = [
  {
    title: "Create your organization",
    description: "Sign up, set your currency and add the company details that appear on documents.",
  },
  {
    title: "Add your team",
    description: "Give each person a role so they see and change only what their work requires.",
  },
  {
    title: "Run the day to day",
    description: "Send invoices, approve spending and pay your team from one shared workspace.",
  },
];

export const SAFEGUARDS = [
  {
    title: "Separated by organization",
    description: "Every record belongs to one organization and requests are scoped to it.",
  },
  {
    title: "Role-based access",
    description: "Permissions are checked by the server, not only hidden in the interface.",
  },
  {
    title: "Exact money calculations",
    description: "Amounts are calculated in whole minor units, so totals do not drift.",
  },
  {
    title: "Traceable history",
    description: "Payment reversals add to the record instead of erasing what happened.",
  },
];

export const QUESTIONS = [
  {
    question: "Who is PuffinPal for?",
    answer:
      "Small teams that want invoicing, spending, people and payroll records in one place instead of scattered spreadsheets.",
  },
  {
    question: "Is it an accounting system?",
    answer:
      "No. PuffinPal handles operational finance. It is not a general ledger or a statutory accounting system.",
  },
  {
    question: "Does it convert between currencies?",
    answer:
      "No. Amounts in different currencies are kept separate and are never converted for you.",
  },
  {
    question: "Does payroll move money?",
    answer:
      "No. It calculates, approves and records payroll. Payments are made through your own bank.",
  },
  {
    question: "Is this a commercial service?",
    answer: "No. PuffinPal is a software engineering portfolio project.",
  },
];
