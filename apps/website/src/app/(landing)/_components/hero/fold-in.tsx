"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface IProps {
  children: React.ReactNode;
  className?: string;
}

const FOLD_RANGE = [0.35, 1];

const FoldIn: React.FC<IProps> = (props) => {
  const { children, className = "" } = props;

  const ref = useRef<HTMLDivElement>(null);
  const isReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 20%"] });

  const rotateX = useTransform(scrollYProgress, FOLD_RANGE, [42, 0]);
  const scale = useTransform(scrollYProgress, FOLD_RANGE, [0.9, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="flex w-full justify-center"
        style={
          isReducedMotion
            ? undefined
            : { rotateX, scale, transformPerspective: 1200, transformOrigin: "50% 20%" }
        }
      >
        {children}
      </motion.div>
    </div>
  );
};

export default FoldIn;
