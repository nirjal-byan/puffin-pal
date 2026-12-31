import Image from "next/image";

import { ACCESS_ROWS } from "@/constants/features";

import IllustrationFrame from "./illustration-frame";

const AccessIllustration: React.FC = () => {
  return (
    <IllustrationFrame className="from-[#e6f1ff]">
      {ACCESS_ROWS.map((row) => (
        <div
          key={row.title}
          className="flex h-14 shrink-0 items-center gap-3 rounded-md bg-surface px-3 shadow-card"
        >
          <Image src={row.icon} alt="" width={20} height={20} />
          <div>
            <p className="text-label-m">{row.title}</p>
            <p className="text-body-s text-text-secondary">{row.description}</p>
          </div>
        </div>
      ))}
    </IllustrationFrame>
  );
};

export default AccessIllustration;
