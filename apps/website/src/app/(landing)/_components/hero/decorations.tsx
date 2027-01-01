import Image from "next/image";

import { FloatingChip } from "@/components";
import { HERO_CHIPS, HERO_DOTS } from "@/constants/hero";

const Decorations: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-full max-w-360 -translate-x-1/2 min-[1360px]:block">
      {HERO_CHIPS.map((chip) => (
        <FloatingChip
          key={chip.title}
          title={chip.title}
          description={chip.description}
          icon={chip.icon}
          className={`absolute motion-safe:animate-float ${chip.position}`}
        />
      ))}
      {HERO_DOTS.map((dot) => (
        <Image
          key={dot.icon}
          src={dot.icon}
          alt=""
          width={dot.size}
          height={dot.size}
          className={`absolute motion-safe:animate-float ${dot.position}`}
        />
      ))}
      <div className="absolute top-[445px] right-12.5 motion-safe:animate-fly-in">
        <Image
          src="/svgs/hero/puffin-flying.svg"
          alt=""
          width={220}
          height={159}
          loading="eager"
          className="[animation-delay:1.8s]! motion-safe:animate-cruise"
        />
      </div>
    </div>
  );
};

export default Decorations;
