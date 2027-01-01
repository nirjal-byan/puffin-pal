import Image from "next/image";

import { Container, PopIn, SectionHeader } from "@/components";
import { SCATTERED_ITEMS, WORKSPACE_ITEMS } from "@/constants/why-puffinpal";

import ComparisonCard from "./comparison-card";
import FloatingDocuments from "./floating-documents";

const WhyPuffinPal: React.FC = () => {
  return (
    <section className="relative isolate overflow-clip">
      <div className="relative mx-auto max-w-360 py-16 lg:py-24">
        <Image
          src="/svgs/why/glow-left.svg"
          alt=""
          width={760}
          height={676}
          className="absolute top-0 left-0 -z-10 h-130 w-full lg:h-full lg:w-[52.8%]"
        />
        <Image
          src="/svgs/why/glow-right.svg"
          alt=""
          width={760}
          height={676}
          className="absolute top-119 left-0 -z-10 h-130 w-full lg:top-0 lg:left-[47.2%] lg:h-full lg:w-[52.8%]"
        />
        <Image
          src="/svgs/why/glow-middle.svg"
          alt=""
          width={680}
          height={420}
          className="absolute top-64 left-[26.4%] -z-10 hidden h-105 w-[47.2%] lg:block"
        />
        <FloatingDocuments />
        <Container className="flex flex-col gap-8 lg:gap-12">
          <SectionHeader
            title="Less juggling, more clarity"
            description="What changes when the work lives in one place."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <PopIn isFloating>
              <ComparisonCard
                title="Scattered tools"
                items={SCATTERED_ITEMS}
                icon="/svgs/why/minus.svg"
                className="border-border bg-[linear-gradient(150deg,#ffffff_8%,#fcfdff_46%,#ecf2ff_92%)]"
              />
            </PopIn>
            <PopIn delay={0.15} isFloating>
              <ComparisonCard
                title="One PuffinPal workspace"
                items={WORKSPACE_ITEMS}
                icon="/svgs/why/check.svg"
                logo="/svgs/puffin.svg"
                className="border-border-primary bg-linear-to-b from-[#e6f1ff] to-white to-75%"
              />
            </PopIn>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default WhyPuffinPal;
