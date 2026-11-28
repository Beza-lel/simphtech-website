"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

interface GalleryRevealProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
}

export function GalleryReveal({ children, className = "", index = 0 }: GalleryRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.08, ease }}
      className={`h-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
