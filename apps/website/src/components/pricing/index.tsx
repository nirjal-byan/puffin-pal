"use client";

import { useState } from "react";

import { BILLING_OPTIONS, type BillingPeriod, type PricingPlan } from "@/constants/pricing";

import PopIn from "../pop-in";

import BillingToggle from "./billing-toggle";
import PricingCard from "./pricing-card";

interface IProps {
  plans: PricingPlan[];
  href: string;
}

const PricingPlans: React.FC<IProps> = (props) => {
  const { plans, href } = props;
  const [billing, setBilling] = useState<BillingPeriod>("yearly");
  const { priceSuffix } = BILLING_OPTIONS.find((option) => option.value === billing)!;

  return (
    <div className="flex flex-col items-center gap-8">
      <PopIn>
        <BillingToggle value={billing} onChange={setBilling} />
      </PopIn>
      <ul className="grid w-full max-w-md items-start gap-6 lg:max-w-none lg:grid-cols-3">
        {plans.map((plan, index) => (
          <PopIn key={plan.name} as="li" isCard delay={index * 0.1}>
            <PricingCard
              plan={plan}
              price={plan.prices[billing]}
              priceSuffix={priceSuffix}
              href={href}
            />
          </PopIn>
        ))}
      </ul>
    </div>
  );
};

export default PricingPlans;
