import type { Session } from "@/types/auth";
import type { WorkspaceApi } from "@/types/api";
import { canAccessNavigationItem, type Tab } from "@/lib/navigation";
import { NAV_ICONS } from "@/components/layout/nav-icons";
import { Settings, type LucideIcon } from "lucide-react";
import OverviewLayout from "./overview-layout";
import { FinancialDashboard } from "./financial-dashboard";

const SHORTCUTS: { tab: Tab; label: string; description: string; icon: LucideIcon }[] = [
  {
    tab: "payroll",
    label: "Run payroll",
    description: "Calculate, approve and pay your team.",
    icon: NAV_ICONS.payroll,
  },
  {
    tab: "accounts-payable",
    label: "Pay bills",
    description: "Approve and settle vendor bills.",
    icon: NAV_ICONS["accounts-payable"],
  },
  {
    tab: "employees",
    label: "Employees",
    description: "Directory and compensation history.",
    icon: NAV_ICONS.employees,
  },
  {
    tab: "leave",
    label: "Leave requests",
    description: "Review requests and balances.",
    icon: NAV_ICONS.leave,
  },
  {
    tab: "reports",
    label: "Financial reports",
    description: "Revenue, costs and cash movement.",
    icon: NAV_ICONS.reports,
  },
  {
    tab: "profile",
    label: "Settings",
    description: "Your profile and account details.",
    icon: Settings,
  },
];

export default function OverviewPage({
  session,
  navigate,
  api,
}: {
  session: Session;
  navigate: (tab: Tab) => void;
  api: WorkspaceApi;
}) {
  const shortcuts = SHORTCUTS.filter(({ tab }) =>
    canAccessNavigationItem(tab, session.permissions),
  );
  return (
    <OverviewLayout>
      <div className="overview-dashboard-grid">
        <FinancialDashboard api={api} permissions={session.permissions} navigate={navigate} />
        <aside className="panel overview-explore-panel" aria-labelledby="overview-shortcuts">
          <header>
            <span className="eyebrow">Quick access</span>
            <h3 id="overview-shortcuts">Frequently used</h3>
          </header>
          <div className="overview-links">
            {shortcuts.map(({ tab, label, description, icon: Icon }) => (
              <button
                type="button"
                key={tab}
                className="overview-link"
                onClick={() => navigate(tab)}
              >
                <span className="overview-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <span className="overview-link-copy">
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <span className="overview-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </OverviewLayout>
  );
}
