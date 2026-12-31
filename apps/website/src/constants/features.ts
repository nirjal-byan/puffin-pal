import type { PillColor } from "@/components/pill";

export const FORECAST_BARS = [
  { inflow: 48, outflow: 30 },
  { inflow: 62, outflow: 44 },
  { inflow: 54, outflow: 36 },
  { inflow: 80, outflow: 40 },
  { inflow: 70, outflow: 52 },
  { inflow: 96, outflow: 48 },
];

export const TEAM_ACTIVITY: {
  initials: string;
  label: string;
  status: string;
  color: PillColor;
}[] = [
  { initials: "AK", label: "Annual leave", status: "Approved", color: "mint" },
  { initials: "MS", label: "Overtime", status: "Pending", color: "sun" },
  { initials: "JT", label: "Attendance", status: "Present", color: "blue" },
];

export const PAY_RUN_STEPS = ["Calculated", "Approved", "Finalized", "Payslips generated"];

export const ACCESS_ROWS = [
  { icon: "/svgs/features/shield.svg", title: "Roles", description: "Each person has one" },
  { icon: "/svgs/features/users.svg", title: "Team", description: "Add your people" },
  { icon: "/svgs/features/shield.svg", title: "Organization", description: "Data kept separate" },
];
