"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface ParallaxImageProps {
  children: React.ReactNode;
  className?: string;
  scale?: [number, number];
  speed?: number;
}

export function ParallaxImage({
  children,
  className = "",
  speed = 0.15,
  scale: scaleRange = [0.92, 1],
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    offset: ["start end", "end start"],
    target: ref,
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5], scaleRange);

  return (
    <div className={`overflow-hidden ${className}`} ref={ref}>
      <motion.div className="will-change-transform" style={{ scale, y }}>
        {children}
      </motion.div>
    </div>
  );
}
