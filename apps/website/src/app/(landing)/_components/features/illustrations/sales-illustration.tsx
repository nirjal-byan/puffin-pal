import { Pill } from "@/components";

import IllustrationFrame from "./illustration-frame";
import IllustrationPanel from "./illustration-panel";

const SalesIllustration: React.FC = () => {
  return (
    <IllustrationFrame className="from-[#e6f1ff]">
      <IllustrationPanel>
        <div className="flex w-full items-center justify-between gap-2">
          <p className="text-label-s text-text-secondary">INV-1042</p>
          <Pill color="sun">Partially paid</Pill>
        </div>
        <p className="text-heading-l">$2,400.00</p>
        <p className="text-body-s text-text-secondary">Northwind Studio · demo data</p>
        <div className="w-full rounded-full bg-subtle">
          <div className="h-2 w-[55%] rounded-full bg-primary" />
        </div>
      </IllustrationPanel>
    </IllustrationFrame>
  );
};

export default SalesIllustration;
