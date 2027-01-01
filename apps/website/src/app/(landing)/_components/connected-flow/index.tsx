import { Container, SectionHeader } from "@/components";

import FlowCard from "./flow-card";
import { FLOW_STEPS } from "./flow-steps";

const ConnectedFlow: React.FC = () => {
  return (
    <section className="py-16 lg:py-24">
      <Container className="flex flex-col gap-6 lg:gap-8">
        <SectionHeader
          title="Approve once. See it everywhere."
          description="One record moves from expense to report."
          className="max-w-250!"
        />
        <ol className="mx-auto grid w-full max-w-147 gap-4 lg:max-w-none lg:grid-cols-2 lg:grid-rows-[minmax(19.375rem,auto)_3.375rem_minmax(19.375rem,auto)] lg:gap-6">
          {FLOW_STEPS.map(({ Illustration, ...step }) => (
            <FlowCard key={step.title} {...step}>
              <Illustration />
            </FlowCard>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default ConnectedFlow;
