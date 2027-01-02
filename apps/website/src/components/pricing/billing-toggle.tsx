"use client";

import { motion } from "framer-motion";
import { useId } from "react";

import { BILLING_OPTIONS, type BillingPeriod } from "@/constants/pricing";

interface IProps {
  value: BillingPeriod;
  onChange: (value: BillingPeriod) => void;
}

const BillingToggle: React.FC<IProps> = (props) => {
  const { value, onChange } = props;
  const thumbId = useId();

  return (
    <div role="group" aria-label="Billing period" className="flex gap-1 rounded-full bg-subtle p-1">
      {BILLING_OPTIONS.map((option) => {
        const isSelected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={`relative cursor-pointer rounded-full px-6 py-3 text-label-m transition duration-200 motion-safe:hover:scale-105 ${isSelected ? "text-text" : "text-text-secondary hover:text-text"}`}
          >
            {isSelected && (
              <motion.span
                layoutId={thumbId}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-surface shadow-card"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default BillingToggle;
