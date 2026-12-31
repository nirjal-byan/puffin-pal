import { Pill } from "@/components";
import { TEAM_ACTIVITY } from "@/constants/features";

import IllustrationFrame from "./illustration-frame";

const PeopleIllustration: React.FC = () => {
  return (
    <IllustrationFrame className="from-[#f1edff]">
      {TEAM_ACTIVITY.map((item) => (
        <div
          key={item.initials}
          className="flex h-14 shrink-0 items-center gap-2 rounded-md bg-surface px-3 shadow-card"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-grape text-label-s text-text-inverse">
            {item.initials}
          </span>
          <p className="flex-1 truncate text-label-m">{item.label}</p>
          <Pill color={item.color}>{item.status}</Pill>
        </div>
      ))}
    </IllustrationFrame>
  );
};

export default PeopleIllustration;
