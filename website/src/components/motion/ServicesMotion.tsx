"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    title: "Brand & Visual Identity",
    desc: "Logo, guidelines, and a visual system that makes your brand unmistakable.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5Z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Website & Digital Presence",
    desc: "Responsive, fast websites that convert visitors into clients.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
  },
  {
    title: "Product & Experience Design",
    desc: "UI/UX, prototypes, and design systems that people want to use.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
      </svg>
    ),
  },
  {
    title: "Creative Content & Marketing",
    desc: "Social, motion, and campaign visuals that cut through the noise.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M12 18v-6" />
        <path d="M9 15l3-3 3 3" />
      </svg>
    ),
  },
];

export function ServicesMotion() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-100px" });

  return (
    <section className="bg-surface">
      <div
        ref={ref}
        className="mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-20 sm:pt-28 pb-16"
      >
        <div className="overflow-hidden">
          <motion.h2
            initial={false}
            animate={isInView ? { y: 0 } : { y: "110%" }}
            transition={{ duration: 0.9, ease }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-4"
          >
            Everything your brand needs to grow.
          </motion.h2>
        </div>

        <motion.p
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, delay: isInView ? 0.15 : 0, ease }}
          className="text-muted text-lg max-w-[600px] mx-auto mb-14"
        >
          From the first brand workshop to your site going live, we handle it end to end.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 text-left max-w-[720px] mx-auto">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={false}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 48, scale: 0.92 }
              }
              transition={{
                duration: 0.7,
                delay: isInView ? 0.25 + i * 0.1 : 0,
                ease,
              }}
            >
              <div className="text-accent-text mb-3">{s.icon}</div>
              <h3 className="font-semibold text-lg mb-1.5">{s.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: isInView ? 0.7 : 0, ease }}
          className="mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm text-accent-text hover:underline underline-offset-4 font-medium"
          >
            Explore all services
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
