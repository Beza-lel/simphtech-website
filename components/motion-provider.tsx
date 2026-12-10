"use client";

import { MotionConfig } from "motion/react";

/**
 * Honours the visitor's reduced-motion setting for every Motion animation:
 * transforms (slides, scales, rotations) are skipped and only opacity fades
 * remain. Scroll-linked and frame-loop motion opt out separately with
 * `useReducedMotion`.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
