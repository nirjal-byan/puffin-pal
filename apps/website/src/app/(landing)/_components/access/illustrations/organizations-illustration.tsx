import Image from "next/image";

import { ORGANIZATION_AREAS, ORGANIZATIONS } from "@/constants/access";

const OrganizationsIllustration: React.FC = () => {
  return (
    <>
      {ORGANIZATIONS.map((organization) => (
        <div
          key={organization.name}
          className={`absolute flex w-61 flex-col gap-3 rounded-2xl border border-border bg-surface p-4 drop-shadow-[0px_8px_12px_#0f172912] ${organization.className}`}
        >
          <div className="flex items-center gap-3">
            <Image src="/svgs/access/shield.svg" alt="" width={22} height={22} />
            <div className="flex flex-col gap-0.5">
              <p className="text-label-m">{organization.name}</p>
              <p className="text-body-s text-text-secondary">Separate workspace</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {ORGANIZATION_AREAS.map((area) => (
              <span
                key={area}
                className="rounded-full bg-subtle px-2.5 py-1.25 text-label-s text-text-secondary"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default OrganizationsIllustration;
