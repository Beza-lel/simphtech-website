"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

interface CaseStudyHeroProps {
  client: string;
  headline: string;
  subheading: string;
}

export function CaseStudyHero({ client, headline, subheading }: CaseStudyHeroProps) {
  return (
    <section className="pt-28 sm:pt-36 pb-10">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease }}
          className="text-accent-text text-sm font-medium mb-3"
        >
          {client}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-tight mb-4"
          >
            {headline}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
          className="text-lg text-muted max-w-[600px] mx-auto"
        >
          {subheading}
        </motion.p>
      </div>
    </section>
  );
}
