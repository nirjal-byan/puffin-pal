import { Container, SectionHeader } from "@/components";

import FeatureCard from "./feature-card";
import { FEATURES } from "./features-list";

const Features: React.FC = () => {
  return (
    <section className="bg-soft-meadow py-16 lg:py-24">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <SectionHeader
          title="Everything your business flock needs"
          description="Six connected areas, one set of records."
          className="max-w-250!"
        />
        <div className="grid gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-y-12">
          {FEATURES.map(({ Illustration, ...feature }) => (
            <FeatureCard key={feature.area} {...feature}>
              <Illustration />
            </FeatureCard>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;
