import Image from "next/image";

import { Pill, StatCard } from "@/components";
import { ATTENTION_ITEMS, CASH_FLOW_BARS, DASHBOARD_NAV, HERO_STATS } from "@/constants/hero";

const DashboardPreview: React.FC = () => {
  return (
    <figure
      aria-label="Financial overview"
      className="flex h-118 w-full overflow-hidden bg-surface"
    >
      <div className="flex w-48 shrink-0 flex-col gap-2 border-r border-border p-4">
        <div className="flex items-center gap-2">
          <span className="relative block size-11">
            <Image src="/svgs/puffin.svg" alt="" width={43} height={41} />
          </span>
          <span className="text-heading-m text-navy">PuffinPal</span>
        </div>
        {DASHBOARD_NAV.map((item, index) => (
          <div
            key={item.label}
            className={`flex items-center gap-3 rounded-sm px-3 py-2 text-label-m ${index === 0 ? "bg-primary-soft text-primary-text" : "text-text-secondary"}`}
          >
            <Image src={item.icon} alt="" width={16} height={16} />
            {item.label}
          </div>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        <p className="text-heading-m">Financial overview</p>

        <div className="grid grid-cols-4 gap-3">
          {HERO_STATS.map((stat) => (
            <StatCard
              key={stat.label}
              label={
                <>
                  <span className="xl:hidden">{stat.shortLabel}</span>
                  <span className="hidden xl:inline">{stat.label}</span>
                </>
              }
              value={stat.value}
            />
          ))}
        </div>

        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-4 rounded-md border border-border p-4">
            <p className="text-label-l">Inflows and outflows</p>
            <div className="flex items-end justify-between gap-1">
              {CASH_FLOW_BARS.map((bar) => (
                <div key={bar.period} className="flex items-end gap-1">
                  <span className="w-4 rounded-sm bg-mint" style={{ height: bar.inflow }} />
                  <span className="w-4 rounded-sm bg-coral" style={{ height: bar.outflow }} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex w-52 shrink-0 xl:w-65 flex-col items-start gap-3 rounded-md border border-border p-4">
            <p className="text-label-l">Needs attention</p>
            {ATTENTION_ITEMS.map((item) => (
              <Pill key={item.label} color={item.color}>
                {item.label}
              </Pill>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
};

export default DashboardPreview;
