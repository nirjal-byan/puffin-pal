import AccessIllustration from "./illustrations/access-illustration";
import FinanceIllustration from "./illustrations/finance-illustration";
import PayrollIllustration from "./illustrations/payroll-illustration";
import PeopleIllustration from "./illustrations/people-illustration";
import SalesIllustration from "./illustrations/sales-illustration";
import SpendingIllustration from "./illustrations/spending-illustration";

export const FEATURES = [
  {
    area: "Sales",
    areaClassName: "text-primary-text",
    title: "Get paid, stay on top",
    description:
      "Draft and issue invoices, download PDFs, record partial or full payments and schedule recurring ones.",
    Illustration: SalesIllustration,
  },
  {
    area: "Spending",
    areaClassName: "text-coral-text",
    title: "Every bill accounted for",
    description:
      "Vendors, multi-line bills and expenses with receipts, approvals, payments and aging.",
    Illustration: SpendingIllustration,
  },
  {
    area: "Finance",
    areaClassName: "text-mint-text",
    title: "See cash before it moves",
    description:
      "Dashboards, CSV and PDF reports, cash flow forecasts and bank CSV reconciliation.",
    Illustration: FinanceIllustration,
  },
  {
    area: "People",
    areaClassName: "text-grape-text",
    title: "Your team, organized",
    description: "Employees, departments, salary history, attendance, leave and overtime.",
    Illustration: PeopleIllustration,
  },
  {
    area: "Payroll",
    areaClassName: "text-sun-text",
    title: "Payday without the panic",
    description:
      "Calculate, approve and finalize fixed-salary pay runs, record payments and issue payslips.",
    Illustration: PayrollIllustration,
  },
  {
    area: "Access control",
    areaClassName: "text-primary-text",
    title: "The right keys for each person",
    description: "Give each team member a role, with every organization’s data kept separate.",
    Illustration: AccessIllustration,
  },
];
