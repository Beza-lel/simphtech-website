"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useCallback, useId, useRef, useState } from "react";

const icons: Record<string, React.ReactNode> = {
  code: (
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
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  graduation: (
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
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
    </svg>
  ),
  layers: (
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
  monitor: (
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
  pen: (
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
  sparkle: (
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
      <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3Z" />
    </svg>
  ),
};

interface ServiceCardProps {
  description: string;
  icon: string;
  items: string[];
  title: string;
}

export function ServiceCard({
  title,
  description,
  items,
  icon,
}: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-60px", once: true });
  const [expanded, setExpanded] = useState(false);

  const toggle = useCallback(() => setExpanded((v) => !v), []);
  const panelId = useId();

  return (
    <motion.div
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      className="border-border border-t"
      initial={{ opacity: 0, y: 24 }}
      ref={ref}
      transition={{ delay: 0.05, duration: 0.5, ease: "easeOut" }}
    >
      {/* The title button stretches over the whole row (after:inset-0), so
          the row stays clickable while the heading keeps its semantics. */}
      <div className="group relative w-full cursor-pointer py-8 text-left sm:py-10">
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-8">
          {/* Icon */}
          <div className="flex items-center gap-4 lg:col-span-1 lg:flex-col lg:items-start lg:gap-3">
            <div className="text-accent-text transition-transform duration-300 group-hover:scale-110">
              {icons[icon]}
            </div>
          </div>

          {/* Title + description */}
          <div className="lg:col-span-7">
            <h2 className="mb-2 font-bold text-2xl tracking-[-0.015em] transition-colors duration-300 group-hover:text-accent-text sm:text-3xl">
              <button
                aria-controls={panelId}
                aria-expanded={expanded}
                className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
                onClick={toggle}
                type="button"
              >
                {title}
              </button>
            </h2>
            <p className="max-w-xl text-muted leading-relaxed">{description}</p>
          </div>

          {/* Expand indicator */}
          <div className="flex items-center lg:col-span-4 lg:justify-end">
            <div className="flex items-center gap-2 text-muted-fg text-sm transition-colors duration-300 group-hover:text-accent-text">
              <span className="hidden sm:inline">
                {expanded ? "Collapse" : "What's included"}
              </span>
              <motion.svg
                animate={{ rotate: expanded ? 180 : 0 }}
                aria-hidden="true"
                fill="none"
                height="20"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                transition={{ duration: 0.3 }}
                viewBox="0 0 24 24"
                width="20"
              >
                <path d="M6 9l6 6 6-6" />
              </motion.svg>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable items */}
      <AnimatePresence>
        {expanded ? (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={{ height: 0, opacity: 0 }}
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="pb-8 sm:pb-10 lg:pl-[calc(8.333%+2rem)]">
              <div className="flex flex-wrap gap-2.5">
                {items.map((item, i) => (
                  <motion.span
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm transition-colors duration-200 hover:border-accent/40 hover:text-accent-text"
                    initial={{ opacity: 0, scale: 0.9, y: 8 }}
                    key={item}
                    transition={{
                      delay: i * 0.04,
                      duration: 0.25,
                      ease: "easeOut",
                    }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
