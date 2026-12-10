"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

interface ScaleRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ScaleReveal({
  children,
  className = "",
  delay = 0,
}: ScaleRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.82, y: 80 }}
      transition={{ delay, duration: 1, ease }}
      viewport={{ margin: "-100px", once: true }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
