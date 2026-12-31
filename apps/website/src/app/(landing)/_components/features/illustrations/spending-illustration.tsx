import Image from "next/image";

import { Pill } from "@/components";

import IllustrationFrame from "./illustration-frame";
import IllustrationPanel from "./illustration-panel";

const SpendingIllustration: React.FC = () => {
  return (
    <IllustrationFrame className="from-[#ffedea]">
      <IllustrationPanel>
        <div className="flex w-full items-center justify-between gap-2 text-label-l">
          <p>Office supplies</p>
          <p>$180.00</p>
        </div>
        <div className="flex items-center gap-2">
          <Image src="/svgs/features/receipt.svg" alt="" width={16} height={16} />
          <p className="text-body-s text-text-secondary">receipt.pdf attached</p>
        </div>
        <div className="flex gap-2">
          <Pill color="mint">Approve</Pill>
          <Pill color="coral">Reject</Pill>
        </div>
      </IllustrationPanel>
    </IllustrationFrame>
  );
};

export default SpendingIllustration;
