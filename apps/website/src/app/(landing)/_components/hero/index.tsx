import Image from "next/image";

import { Button, Container } from "@/components";
import { APP_URL } from "@/config/app";

import CompactPreview from "./compact-preview";
import DashboardPreview from "./dashboard-preview";
import Decorations from "./decorations";
import FoldIn from "./fold-in";
import MacbookFrame from "./macbook-frame";

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-hero-sky">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-140 bg-hero-grid bg-size-[65px_65px] opacity-35 md:h-175 md:bg-size-[120px_120px]"
      />

      <Container className="flex flex-col items-center gap-6 pt-33.5 text-center md:pt-44.5">
        <h1 className="relative text-heading-l md:text-display-l lg:text-display-xl">
          Your money and <br className="sm:hidden" />
          your team, <br className="hidden sm:inline" />
          in <br className="sm:hidden" />
          <span className="relative isolate inline-block text-primary-text">
            one happy workspace
            <Image
              src="/svgs/hero/underline-mobile.svg"
              alt=""
              width={336}
              height={16}
              className="absolute -z-10 top-[76%] left-0 h-4 w-full sm:hidden"
            />
            <Image
              src="/svgs/hero/underline.svg"
              alt=""
              width={694}
              height={24}
              className="absolute -z-10 top-[82.5%] left-0 hidden h-[30%] w-full sm:block"
            />
          </span>
        </h1>

        <p className="relative max-w-160 text-body-m text-text-secondary lg:text-body-l">
          Invoices, bills, payroll and leave, connected. An approved expense or a finalized payroll
          shows up in the same reports.
        </p>

        <div className="relative flex flex-col items-center gap-3 sm:flex-row">
          <Button href={APP_URL} size="lg">
            Create a workspace
          </Button>
          <Button href="/features" variant="secondary" size="lg" showArrow={false}>
            Explore features
          </Button>
        </div>

        <FoldIn className="w-full pt-8 md:pt-14 lg:z-10 lg:pb-24">
          <CompactPreview />
          <MacbookFrame>
            <DashboardPreview />
          </MacbookFrame>
        </FoldIn>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-hero-fade lg:h-70"
      />

      <Decorations />
    </section>
  );
};

export default Hero;
