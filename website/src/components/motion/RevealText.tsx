"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

export function RevealText({
  children,
  className = "",
  delay = 0,
  as = "div",
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-100px" });

  const Tag = motion.create(as);

  return (
    <div ref={ref} className="overflow-hidden">
      <Tag
        initial={false}
        animate={isInView ? { y: 0 } : { y: "110%" }}
        transition={{
          duration: 0.9,
          delay: isInView ? delay : 0,
          ease,
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
