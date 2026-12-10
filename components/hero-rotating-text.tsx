"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const words = ["communicate clearly", "look exceptional", "grow confidently"];

export function HeroRotatingText() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <span className="relative inline-block whitespace-nowrap text-accent-text">
      <AnimatePresence mode="wait">
        <motion.span
          animate={{ opacity: 1, y: 0 }}
          className="inline-block"
          exit={{ opacity: 0, y: -20 }}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          key={words[index]}
          transition={{ duration: 0.4 }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
