"use client";

import { motion } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: Direction;
  distance?: number;
}

const directionOffset: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 60 },
  down: { x: 0, y: -60 },
  left: { x: 60, y: 0 },
  right: { x: -60, y: 0 },
  none: { x: 0, y: 0 },
};

const ease = [0.22, 1, 0.36, 1] as const;

export function FadeIn({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  direction = "up",
  distance = 60,
}: FadeInProps) {
  const base = directionOffset[direction];
  const ratio = distance / 60;

  return (
    <motion.div
      initial={{ opacity: 0, x: base.x * ratio, y: base.y * ratio }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
