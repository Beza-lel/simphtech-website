"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

// Created once at module scope: motion.create() inside render would make a new
// component type each time, remounting the subtree and restarting the reveal.
const tags = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
};

interface RevealTextProps {
  as?: keyof typeof tags;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealText({
  children,
  className = "",
  delay = 0,
  as = "div",
}: RevealTextProps) {
  const Tag = tags[as];

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 40 }}
      transition={{ delay, duration: 0.9, ease }}
      viewport={{ margin: "-100px", once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </Tag>
  );
}
