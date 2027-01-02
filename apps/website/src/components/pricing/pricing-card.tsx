import Image from "next/image";

import Button from "../button";

import type { PricingPlan } from "@/constants/pricing";

const cardClasses = {
  default:
    "border border-border bg-[linear-gradient(128deg,#ffffff_8%,#fcfdff_46%,#ecf2ff_92%)] shadow-card hover:shadow-float",
  featured: "border-2 border-primary bg-linear-to-b from-[#e6f1ff] to-white to-75% shadow-float",
};

interface IProps {
  plan: PricingPlan;
  price: string;
  priceSuffix: string;
  href: string;
}

const PricingCard: React.FC<IProps> = (props) => {
  const { plan, price, priceSuffix, href } = props;

  return (
    <div
      className={`flex h-full flex-col gap-4 rounded-[1.25rem] p-8 transition-shadow duration-300 ${cardClasses[plan.isFeatured ? "featured" : "default"]}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-heading-m">{plan.name}</h3>
        {plan.isFeatured && <p className="text-label-s text-primary-text">Most popular</p>}
      </div>
      <p className="text-body-m text-text-secondary">{plan.description}</p>
      <p key={price} className="flex items-end gap-2 motion-safe:animate-price-in">
        <span className="text-display-l">{price}</span>
        <span className="text-body-m text-text-secondary">{priceSuffix}</span>
      </p>
      <Button
        href={href}
        variant={plan.isFeatured ? "primary" : "dark"}
        size="lg"
        showArrow={false}
        className="w-full"
      >
        Choose {plan.name}
      </Button>
      <ul className="flex flex-col gap-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-body-m">
            <Image src="/svgs/pricing/check.svg" alt="" width={18} height={18} />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PricingCard;
