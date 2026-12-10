"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  label: string;
  suffix?: string;
  value: string;
}

export function AnimatedCounter({
  value,
  label,
  suffix,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-100px", once: true });
  const reduceMotion = useReducedMotion();
  // Start from the real value so the prerendered HTML is correct; the count-up
  // only replaces it once the counter scrolls into view.
  const [displayValue, setDisplayValue] = useState(value);

  const numericValue = Number.parseInt(value, 10);
  const isNumeric = !Number.isNaN(numericValue);

  useEffect(() => {
    if (!(isInView && isNumeric) || reduceMotion) {
      return;
    }

    let start = 0;
    const end = numericValue;
    const duration = 1500;
    const startTime = performance.now();

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      start = Math.round(eased * end);
      setDisplayValue(String(start));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [isInView, numericValue, isNumeric, reduceMotion]);

  return (
    <div className="text-center" ref={ref}>
      <motion.p
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className={`font-bold text-accent ${
          isNumeric || value.length <= 8
            ? "text-3xl sm:text-4xl"
            : "text-xl sm:text-2xl"
        }`}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        {displayValue}
        {suffix ? <span>{suffix}</span> : null}
      </motion.p>
      <p className="mt-1 text-muted text-sm">{label}</p>
    </div>
  );
}
