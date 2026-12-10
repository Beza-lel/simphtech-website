"use client";

import { motion } from "motion/react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    desc: "Logo, guidelines, and a visual system that makes your brand unmistakable.",
    icon: (
      <svg
        aria-hidden="true"
        fill="none"
        height="28"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="28"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5Z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Brand & Visual Identity",
  },
  {
    desc: "Responsive, fast websites that convert visitors into clients.",
    icon: (
      <svg
        aria-hidden="true"
        fill="none"
        height="28"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="28"
      >
        <rect height="14" rx="2" width="20" x="2" y="3" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
    title: "Website & Digital Presence",
  },
  {
    desc: "UI/UX, prototypes, and design systems that people want to use.",
    icon: (
      <svg
        aria-hidden="true"
        fill="none"
        height="28"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="28"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
      </svg>
    ),
    title: "Product & Experience Design",
  },
  {
    desc: "Social, motion, and campaign visuals that cut through the noise.",
    icon: (
      <svg
        aria-hidden="true"
        fill="none"
        height="28"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="28"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M12 18v-6" />
        <path d="M9 15l3-3 3 3" />
      </svg>
    ),
    title: "Creative Content & Marketing",
  },
];

export function ServicesMotion() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-[720px] px-4 pt-20 pb-16 text-left sm:px-6 sm:pt-28">
        <motion.h2
          className="mb-4 font-bold text-3xl leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]"
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.9, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Everything your brand <br className="hidden sm:inline" />
          needs to grow.
        </motion.h2>

        <motion.p
          className="mb-14 max-w-[600px] text-lg text-muted"
          initial={{ opacity: 0, y: 24 }}
          transition={{ delay: 0.15, duration: 0.7, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          From the first brand workshop to your site going live,{" "}
          <br className="hidden sm:inline" />
          we handle it end to end.
        </motion.p>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 text-left sm:grid-cols-2">
          {services.map((s, i) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 48 }}
              key={s.title}
              transition={{ delay: 0.25 + i * 0.1, duration: 0.7, ease }}
              viewport={{ margin: "-100px", once: true }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
            >
              <div className="mb-3 text-accent-text">{s.icon}</div>
              <h3 className="mb-1.5 font-semibold text-lg">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.7, duration: 0.6, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <Link
            className="inline-flex items-center gap-1 font-medium text-accent-text text-sm underline-offset-4 hover:underline"
            href="/services"
          >
            Explore all services
            <svg
              aria-hidden="true"
              fill="none"
              height="12"
              viewBox="0 0 16 16"
              width="12"
            >
              <path
                d="M6 4l4 4-4 4"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
