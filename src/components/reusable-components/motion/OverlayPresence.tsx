"use client";

import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Keeps a closed overlay mounted until its exit animation has finished. The child needs a `key`,
// and its Radix parts need `forceMount`.
export function OverlayPresence(props: { isOpen: boolean; children: ReactNode }) {
  const { isOpen, children } = props;
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>{isOpen ? children : null}</AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}
