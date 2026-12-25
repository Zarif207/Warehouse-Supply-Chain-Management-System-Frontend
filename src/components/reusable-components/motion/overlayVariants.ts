import type { Variants } from "framer-motion";

// The overlay animations of the housekeeping front.
export type TMotionDirection = "forward" | "backward" | "idle";

const PAGE_EASE = [0.16, 1, 0.3, 1] as const;
const SLIDE = { duration: 0.3, ease: [0.4, 0, 0.2, 1] } as const;
const slideAndFade = { x: SLIDE, opacity: { duration: 0.3, ease: "linear" } } as const;

const towards = (direction: TMotionDirection, distance: number) =>
  direction === "forward" ? distance : direction === "backward" ? -distance : 0;

export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: "linear" } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: "linear" } },
};

// A modal page slides in from the side it comes from and grows a little. The first page has no
// direction, so it only grows and fades in.
export const modalPageVariants: Variants = {
  enter: (direction: TMotionDirection) => ({
    opacity: 0,
    x: towards(direction, 80),
    scale: 0.97,
  }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.25, ease: PAGE_EASE } },
  exit: (direction: TMotionDirection) => ({
    opacity: 0,
    x: towards(direction, -80),
    scale: 0.97,
    transition: { duration: 0.2, ease: PAGE_EASE },
  }),
};

// The drawer closes the way it opened, only travelling further.
export const drawerPanelVariants: Variants = {
  hidden: { x: 120, opacity: 0.001 },
  visible: { x: 0, opacity: 1, transition: slideAndFade },
  exit: { x: 220, opacity: 0.001, transition: slideAndFade },
};

export const drawerPageVariants: Variants = {
  enter: (direction: TMotionDirection) => ({ opacity: 0, x: towards(direction, 60) }),
  center: { opacity: 1, x: 0, transition: { duration: 0.25, ease: PAGE_EASE } },
  exit: (direction: TMotionDirection) => ({
    opacity: 0,
    x: towards(direction, -60),
    transition: { duration: 0.2, ease: PAGE_EASE },
  }),
};
