export type BillingPeriod = "yearly" | "lifetime";

export interface PricingPlan {
  name: string;
  description: string;
  prices: Record<BillingPeriod, string>;
  features: string[];
  isFeatured?: boolean;
}

export const BILLING_OPTIONS: { value: BillingPeriod; label: string; priceSuffix: string }[] = [
  { value: "yearly", label: "Yearly", priceSuffix: "per year" },
  { value: "lifetime", label: "Lifetime", priceSuffix: "one-time" },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    description: "For small teams getting organized.",
    prices: { yearly: "$90", lifetime: "$249" },
    features: [
      "Clients and invoices",
      "Partial and full payments",
      "Recurring invoices",
      "Vendors, bills and expenses",
      "Attachments and approvals",
    ],
  },
  {
    name: "Growth",
    description: "For teams that need the whole picture.",
    prices: { yearly: "$290", lifetime: "$699" },
    features: [
      "Everything in Starter",
      "Dashboards and financial reports",
      "Cash flow forecasting",
      "Bank statement reconciliation",
      "Employees, attendance and leave",
    ],
    isFeatured: true,
  },
  {
    name: "Business",
    description: "For companies running payroll and roles.",
    prices: { yearly: "$590", lifetime: "$1,499" },
    features: [
      "Everything in Growth",
      "Overtime tracking",
      "Calculate and approve pay runs",
      "Payslip generation",
      "Roles for every team member",
    ],
  },
];
