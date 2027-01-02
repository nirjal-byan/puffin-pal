import { Container, PricingPlans, SectionHeader } from "@/components";
import { APP_URL } from "@/config/app";
import { PRICING_PLANS } from "@/constants/pricing";

const Pricing: React.FC = () => {
  return (
    <section className="bg-soft-meadow py-16 lg:py-24">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <SectionHeader
          title="Simple plans that grow with you"
          description="Pay yearly, or pay once and keep it for life."
        />
        <PricingPlans plans={PRICING_PLANS} href={APP_URL} />
      </Container>
    </section>
  );
};

export default Pricing;
