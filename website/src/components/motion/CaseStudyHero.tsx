"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

interface CaseStudyHeroProps {
  client: string;
  headline: string;
  subheading: string;
}

export function CaseStudyHero({ client, headline, subheading }: CaseStudyHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-100px" });

  return (
    <section className="pt-28 sm:pt-36 pb-10">
      <div ref={ref} className="mx-auto max-w-[980px] px-4 sm:px-6 text-center">
        <motion.p
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease }}
          className="text-accent-text text-sm font-medium mb-3"
        >
          {client}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={false}
            animate={isInView ? { y: 0 } : { y: "110%" }}
            transition={{ duration: 0.9, delay: isInView ? 0.1 : 0, ease }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-tight mb-4"
          >
            {headline}
          </motion.h1>
        </div>

        <motion.p
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, delay: isInView ? 0.25 : 0, ease }}
          className="text-lg text-muted max-w-[600px] mx-auto"
        >
          {subheading}
        </motion.p>
      </div>
    </section>
  );
}
