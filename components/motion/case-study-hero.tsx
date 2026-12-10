"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

interface CaseStudyHeroProps {
  client: string;
  headline: string;
  subheading: string;
}

export function CaseStudyHero({
  client,
  headline,
  subheading,
}: CaseStudyHeroProps) {
  return (
    <section className="pt-28 pb-10 sm:pt-36">
      <div className="mx-auto max-w-[980px] px-4 text-center sm:px-6">
        <motion.p
          className="mb-3 font-medium text-accent-text text-sm"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {client}
        </motion.p>

        <motion.h1
          className="mb-4 font-bold text-3xl leading-tight tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem]"
          initial={{ opacity: 0, y: 40 }}
          transition={{ delay: 0.1, duration: 0.9, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {headline}
        </motion.h1>

        <motion.p
          className="mx-auto max-w-[600px] text-lg text-muted"
          initial={{ opacity: 0, y: 24 }}
          transition={{ delay: 0.25, duration: 0.8, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {subheading}
        </motion.p>
      </div>
    </section>
  );
}
