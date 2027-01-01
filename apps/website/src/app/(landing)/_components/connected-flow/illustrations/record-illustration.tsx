import Image from "next/image";

import { BACK_CARD_LINES } from "@/constants/connected-flow";

const RecordIllustration: React.FC = () => {
  return (
    <>
      <div className="absolute top-4.25 left-8.75 h-37.5 w-60 -rotate-6 rounded-2xl border border-border bg-surface opacity-80 shadow-card">
        {BACK_CARD_LINES.map((line) => (
          <span key={line} className={`absolute left-4.75 h-2 rounded bg-subtle ${line}`} />
        ))}
      </div>
      <div className="absolute top-20.75 left-3.75 flex w-70 rotate-2 flex-col gap-3 rounded-2xl border border-border bg-surface p-4 drop-shadow-[0px_8px_12px_#0f172912]">
        <div className="flex items-center gap-3">
          <Image src="/svgs/flow/receipt.svg" alt="" width={22} height={22} />
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-label-m">Office supplies</p>
            <p className="text-body-s text-text-secondary">Vendor bill</p>
          </div>
          <p className="text-label-l">$180.00</p>
        </div>
        <span className="h-px bg-border" />
        <div className="flex items-center gap-2 text-label-s">
          <span className="flex items-center gap-1.5 rounded-full bg-subtle px-2.5 py-1.25 text-text-secondary">
            <Image src="/svgs/flow/file-text.svg" alt="" width={14} height={14} />
            receipt.pdf
          </span>
          <span className="rounded-full bg-sun-soft px-2.5 py-1.25 text-sun-text">
            Needs approval
          </span>
        </div>
      </div>
    </>
  );
};

export default RecordIllustration;
