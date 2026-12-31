import { FORECAST_BARS } from "@/constants/features";

import IllustrationFrame from "./illustration-frame";
import IllustrationPanel from "./illustration-panel";

const FinanceIllustration: React.FC = () => {
  return (
    <IllustrationFrame className="from-[#e5f9ef]">
      <IllustrationPanel>
        <p className="text-label-m">Cash flow forecast</p>
        <div className="flex w-full items-end justify-center gap-2">
          {FORECAST_BARS.map((bar) => (
            <div key={bar.inflow} className="flex items-end gap-1">
              <span className="w-3 rounded-sm bg-mint" style={{ height: bar.inflow }} />
              <span className="w-3 rounded-sm bg-coral" style={{ height: bar.outflow }} />
            </div>
          ))}
        </div>
        <p className="text-body-s text-text-secondary">Inflows and outflows · demo data</p>
      </IllustrationPanel>
    </IllustrationFrame>
  );
};

export default FinanceIllustration;
