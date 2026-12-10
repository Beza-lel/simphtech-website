"use client";

import { useMotionValue, useSpring, useTransform } from "motion/react";
import { type MouseEvent, useCallback, useRef } from "react";

interface TiltOptions {
  damping?: number;
  /** Maximum rotation on each axis, in degrees. */
  deg: number;
  /** Opacity at the centre of the glare highlight. */
  glareAlpha?: number;
  /** Radius of the glare highlight, as a percentage of the element. */
  glareSize?: number;
  stiffness?: number;
}

/**
 * Pointer-driven 3D tilt with an optional glare highlight, shared by the
 * case study cards, gallery images and the home page tilt cards.
 */
export function useTilt({
  deg,
  damping = 25,
  stiffness = 200,
  glareAlpha = 0.08,
  glareSize = 60,
}: TiltOptions) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rawRotateX = useTransform(my, [0, 1], [deg, -deg]);
  const rawRotateY = useTransform(mx, [0, 1], [-deg, deg]);
  const rotateX = useSpring(rawRotateX, { damping, stiffness });
  const rotateY = useSpring(rawRotateY, { damping, stiffness });

  const glareX = useTransform(mx, [0, 1], [0, 100]);
  const glareY = useTransform(my, [0, 1], [0, 100]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,${glareAlpha}) 0%, transparent ${glareSize}%)`
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) {
        return;
      }
      mx.set((e.clientX - rect.left) / rect.width);
      my.set((e.clientY - rect.top) / rect.height);
    },
    [mx, my]
  );

  const handleMouseLeave = useCallback(() => {
    mx.set(0.5);
    my.set(0.5);
  }, [mx, my]);

  return {
    glareBackground,
    handleMouseLeave,
    handleMouseMove,
    ref,
    rotateX,
    rotateY,
  };
}
