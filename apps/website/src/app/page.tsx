import { Hero } from "@/components/hero";
import { CallToAction, Features, HowItWorks, Questions, Safeguards } from "@/components/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Features />
        <HowItWorks />
        <Safeguards />
        <Questions />
        <CallToAction />
      </main>
      <SiteFooter />
    </>
  );
}
