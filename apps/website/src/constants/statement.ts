import { Banknote, CircleCheck, Repeat, TrendingUp } from "lucide-react";

export const MONEY_TOPICS = [
  "Invoices",
  "Bills",
  "Expenses",
  "Payments",
  "Cash flow",
  "Reports",
  "Retainers",
];

export const PEOPLE_TOPICS = [
  "Employees",
  "Attendance",
  "Leave",
  "Payroll",
  "Overtime",
  "Payslips",
  "Roles",
];

export const HEADLINE_SEGMENTS = [
  {
    text: "Small teams often invoice in one tool, track expenses in spreadsheets, run payroll somewhere else and approve leave over email. ",
  },
  { text: "PuffinPal", className: "text-primary-text" },
  { text: " connects the dots, " },
  {
    text: "so records are entered once, approvals are easy to trace and you can see cash coming in and going\u00a0out.",
    className: "text-text-muted",
  },
];

export const NOTE = {
  title: "Enter it once",
  description: "It shows up in your reports.",
  icon: Repeat,
};

export const HIDDEN_NOTES = [
  {
    title: "Approve with a trail",
    description: "Expenses and leave stay traceable.",
    icon: CircleCheck,
    collapsed: "w-55.25 opacity-80",
  },
  {
    title: "Run payroll",
    description: "Finalized pay reaches your reports.",
    icon: Banknote,
    collapsed: "w-47.25 opacity-45",
  },
  {
    title: "Watch cash flow",
    description: "Money in and out, in one view.",
    icon: TrendingUp,
    collapsed: "w-39.25 opacity-25",
  },
];

export const JUGGLED_ITEMS = [
  {
    icon: "/svgs/statement/invoice.svg",
    width: 55,
    height: 74,
    position: "top-[34.49%] left-[23.29%] w-[15.21%] -rotate-17",
  },
  {
    icon: "/svgs/statement/coin-left.svg",
    width: 30,
    height: 33,
    position: "top-[13.17%] left-[34.57%] w-[8.33%] -rotate-20 [animation-delay:-0.45s]!",
  },
  {
    icon: "/svgs/statement/receipt.svg",
    width: 34,
    height: 62,
    position: "top-[15.9%] left-[50.89%] w-[9.38%] rotate-12 [animation-delay:-0.9s]!",
  },
  {
    icon: "/svgs/statement/coin-top.svg",
    width: 29,
    height: 32,
    position: "top-[15.6%] left-[65.4%] w-[7.92%] rotate-24 [animation-delay:-1.35s]!",
  },
  {
    icon: "/svgs/statement/calendar.svg",
    width: 62,
    height: 62,
    position: "top-[35.26%] left-[74.88%] w-[17.29%] rotate-12 [animation-delay:-1.8s]!",
  },
  {
    icon: "/svgs/statement/coin-right.svg",
    width: 30,
    height: 33,
    position: "top-[61.67%] left-[79.78%] w-[8.33%] -rotate-19 [animation-delay:-2.25s]!",
  },
];
