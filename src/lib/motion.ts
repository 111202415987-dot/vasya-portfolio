import type { Transition } from "framer-motion";

/** Kurva easing editorial yang halus (cepat di awal, mendarat lembut). */
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 28,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;
