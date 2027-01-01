"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface IProps {
  children: React.ReactNode;
  className?: string;
}

const FOLD_SCROLL = [0, 420];

const FoldIn: React.FC<IProps> = (props) => {
  const { children, className = "" } = props;

  const isReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const rotateX = useTransform(scrollY, FOLD_SCROLL, [40, 0]);
  const scale = useTransform(scrollY, FOLD_SCROLL, [0.9, 1]);

  return (
    <div className={`relative ${className}`}>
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
