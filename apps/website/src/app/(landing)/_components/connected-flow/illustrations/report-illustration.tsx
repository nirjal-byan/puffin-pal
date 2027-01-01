import { EXPENSE_BARS } from "@/constants/connected-flow";

const ReportIllustration: React.FC = () => {
  return (
    <div className="absolute top-10 left-2.5 flex w-72.5 flex-col gap-3 rounded-2xl border border-border bg-surface p-4 drop-shadow-[0px_8px_12px_#0f172912]">
      <div className="flex items-center gap-3">
        <div className="flex flex-1 flex-col gap-0.5">
          <p className="text-label-m">Expenses</p>
          <p className="text-body-s text-text-secondary">This month</p>
        </div>
        <p className="text-heading-s">$4,260</p>
      </div>
      <div className="flex h-30 items-end justify-between">
        {EXPENSE_BARS.map((height, index) => (
          <span
            key={height}
            className={`w-5 rounded-t-[6px] rounded-b-xs ${index === EXPENSE_BARS.length - 1 ? "bg-primary" : "bg-primary-soft"}`}
            style={{ height }}
          />
        ))}
      </div>
    </div>
  );
};

export default ReportIllustration;
