"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

interface GalleryRevealProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
}

export function GalleryReveal({
  children,
  className = "",
  index = 0,
}: GalleryRevealProps) {
  return (
    <motion.div
      className={`h-full ${className}`}
      initial={{ opacity: 0, scale: 0.95, y: 40 }}
      transition={{ delay: index * 0.08, duration: 0.8, ease }}
      viewport={{ margin: "-80px", once: true }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
