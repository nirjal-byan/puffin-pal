import Image from "next/image";

import { JUGGLED_ITEMS } from "@/constants/statement";

const JugglingPuffin: React.FC = () => {
  return (
    <div aria-hidden="true" className="relative aspect-6/5 w-65 shrink-0 lg:w-90">
      <Image
        src="/svgs/statement/accents.svg"
        alt=""
        width={272}
        height={218}
        className="absolute top-[49.69%] left-1/2 h-auto w-[75.63%] -translate-1/2"
      />
      {JUGGLED_ITEMS.map((item) => (
        <Image
          key={item.icon}
          src={item.icon}
          alt=""
          width={item.width}
          height={item.height}
          className={`absolute h-auto -translate-1/2 motion-safe:animate-juggle ${item.position}`}
        />
      ))}
      <Image
        src="/svgs/statement/puffin.svg"
        alt=""
        width={164}
        height={176}
        className="absolute top-[33.36%] left-[24.28%] h-auto w-[45.47%]"
      />
    </div>
  );
};

export default JugglingPuffin;
