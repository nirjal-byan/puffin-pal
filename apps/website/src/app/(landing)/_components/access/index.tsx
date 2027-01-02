import { Container, SectionHeader, VisualCard } from "@/components";

import OrganizationsIllustration from "./illustrations/organizations-illustration";
import RolesIllustration from "./illustrations/roles-illustration";

const Access: React.FC = () => {
  return (
    <section className="py-16 lg:py-24">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <SectionHeader
          title="Share the work, not everything"
          description="Roles and separation are part of the workspace."
        />
        <div className="mx-auto grid w-full max-w-147 gap-4 lg:max-w-none lg:grid-cols-2 lg:gap-6">
          <VisualCard
            title="A role for everyone"
            description="Add teammates and give each person access that fits their work."
            visualClassName="h-72"
            className="from-[#f1ecff] via-[#fbfaff]"
          >
            <RolesIllustration />
          </VisualCard>
          <VisualCard
            title="Your data stays yours"
            description="Every organization has its own space, with its records kept separate."
            visualClassName="h-72"
            className="from-[#e5f9f0] via-[#f9fdfb]"
            delay={0.15}
          >
            <OrganizationsIllustration />
          </VisualCard>
        </div>
      </Container>
    </section>
  );
};

export default Access;
