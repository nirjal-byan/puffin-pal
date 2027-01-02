import {
  Access,
  ConnectedFlow,
  Features,
  Hero,
  Pricing,
  Statement,
  WhyPuffinPal,
} from "./_components";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <WhyPuffinPal />
      <Features />
      <ConnectedFlow />
      <Access />
      <Pricing />
    </>
  );
}
