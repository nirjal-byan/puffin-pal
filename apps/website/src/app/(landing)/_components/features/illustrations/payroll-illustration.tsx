import Image from "next/image";

import { PAY_RUN_STEPS } from "@/constants/features";

import IllustrationFrame from "./illustration-frame";
import IllustrationPanel from "./illustration-panel";

const PayrollIllustration: React.FC = () => {
  return (
    <IllustrationFrame className="from-[#fff6d9]">
      <IllustrationPanel>
        <div className="flex w-full items-center justify-between gap-2">
          <p className="text-label-l">December pay run</p>
          <Image src="/svgs/features/banknote.svg" alt="" width={20} height={20} />
        </div>
        {PAY_RUN_STEPS.map((step) => (
          <div key={step} className="flex items-center gap-2">
            <Image src="/svgs/features/check.svg" alt="" width={16} height={16} />
            <p className="text-body-s">{step}</p>
          </div>
        ))}
      </IllustrationPanel>
    </IllustrationFrame>
  );
};

export default PayrollIllustration;
