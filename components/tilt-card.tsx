"use client";

import { motion } from "motion/react";
import { useTilt } from "@/hooks/use-tilt";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltDeg?: number;
}

export function TiltCard({
  children,
  className = "",
  tiltDeg = 6,
}: TiltCardProps) {
  const { ref, rotateX, rotateY, handleMouseMove, handleMouseLeave } = useTilt({
    deg: tiltDeg,
  });

  return (
    <motion.div
      className={className}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={ref}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
    >
      {children}
    </motion.div>
  );
}
