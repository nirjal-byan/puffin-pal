import { BatteryFull, Search, Wifi } from "lucide-react";
import Image from "next/image";

import { DESKTOP_MENU_ITEMS } from "@/constants/hero";

const DesktopMenuBar: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="flex h-6 shrink-0 items-center justify-between bg-white/55 px-3 text-[11px] text-text backdrop-blur"
    >
      <div className="flex items-center gap-4">
        <Image src="/svgs/puffin.svg" alt="" width={15} height={14} />
        <span className="font-semibold">PuffinPal</span>
        {DESKTOP_MENU_ITEMS.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <BatteryFull size={15} />
        <Wifi size={13} />
        <Search size={12} />
        <span>Thu</span>
        <span>9:41 AM</span>
      </div>
    </div>
  );
};

export default DesktopMenuBar;
