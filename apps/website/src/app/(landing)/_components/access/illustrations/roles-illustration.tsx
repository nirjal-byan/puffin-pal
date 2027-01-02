import { TEAM_MEMBERS } from "@/constants/access";

const RolesIllustration: React.FC = () => {
  return (
    <div className="absolute top-9 left-2.5 flex w-72.5 flex-col gap-2.5">
      {TEAM_MEMBERS.map((member) => (
        <div
          key={member.initials}
          className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 drop-shadow-[0px_8px_12px_#0f172912]"
        >
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full text-label-s text-text-inverse ${member.avatarClassName}`}
          >
            {member.initials}
          </span>
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-label-m">{member.name}</p>
            <p className="text-body-s text-text-secondary">Teammate</p>
          </div>
          <span className={`rounded-full px-2.5 py-1.25 text-label-s ${member.roleClassName}`}>
            {member.role}
          </span>
        </div>
      ))}
    </div>
  );
};

export default RolesIllustration;
