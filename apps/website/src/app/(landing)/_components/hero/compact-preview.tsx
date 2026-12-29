import { StatCard } from "@/components";
import { HERO_STATS } from "@/constants/hero";

const CompactPreview: React.FC = () => {
  return (
    <figure className="flex w-full flex-col gap-3 text-left rounded-xl bg-surface p-4 shadow-float lg:hidden">
      <figcaption className="text-label-m">Financial overview · demo data</figcaption>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {HERO_STATS.map((stat) => (
          <StatCard key={stat.label} label={stat.shortLabel} value={stat.value} />
        ))}
      </div>
    </figure>
  );
};

export default CompactPreview;
