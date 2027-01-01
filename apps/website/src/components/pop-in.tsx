"use client";

import { motion } from "framer-motion";

const FLOAT_SECONDS = 7;

interface IProps {
  children: React.ReactNode;
  as?: "div" | "li";
  className?: string;
  delay?: number;
  isCard?: boolean;
}

const PopIn: React.FC<IProps> = (props) => {
  const { children, as = "div", className = "", delay = 0, isCard = false } = props;

  const Wrapper = motion[as];

  return (
    <Wrapper
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className="h-full"
        variants={{
          hidden: { opacity: 0, scale: 0.95, y: 24 },
          shown: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { type: "spring", stiffness: 140, damping: 22, delay },
          },
        }}
      >
        <motion.div
          className="h-full"
          animate={isCard ? { y: [0, -4, 0] } : undefined}
          transition={{
            duration: FLOAT_SECONDS,
            ease: "easeInOut",
            repeat: Infinity,
            delay: delay * 6,
          }}
        >
          <motion.div
            className="h-full"
            whileHover={isCard ? { scale: 1.015 } : undefined}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </Wrapper>
  );
};

export default PopIn;
