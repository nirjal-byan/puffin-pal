"use client";

import "lenis/dist/lenis.css";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";

interface IProps {
  children: React.ReactNode;
}

const MotionProvider: React.FC<IProps> = (props) => {
  const { children } = props;

  const isReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true, lerp: 0.09, smoothWheel: !isReducedMotion }}>
        {children}
      </ReactLenis>
    </MotionConfig>
  );
};

export default MotionProvider;
