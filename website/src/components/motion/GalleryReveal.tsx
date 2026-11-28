"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

interface GalleryRevealProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
}

export function GalleryReveal({ children, className = "", index = 0 }: GalleryRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 40, scale: 0.95 }
      }
      transition={{
        duration: 0.8,
        delay: isInView ? index * 0.08 : 0,
        ease,
      }}
      className={`h-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
