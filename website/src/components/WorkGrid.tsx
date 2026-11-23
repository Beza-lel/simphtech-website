"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { CaseStudy } from "@/lib/case-studies";
import { CaseStudyCard } from "./CaseStudyCard";

interface WorkGridProps {
  studies: CaseStudy[];
  industries: string[];
  serviceTypes: string[];
}

export function WorkGrid({ studies, industries }: WorkGridProps) {
  const [filter, setFilter] = useState<string>("all");

  const filters = [
    { label: "All", value: "all" },
    ...industries.map((i) => ({ label: i, value: i })),
  ];

  const filtered = studies.filter((study) => {
    if (filter === "all") return true;
    return study.industry === filter;
  });

  return (
    <>
      <div className="flex gap-2 mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:justify-center">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`shrink-0 px-4 py-2 text-sm rounded-full border transition-colors ${
              filter === f.value
                ? "bg-accent text-white border-accent"
                : "bg-transparent text-muted border-border hover:border-foreground/30"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((study) => (
            <motion.div
              key={study.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <CaseStudyCard study={study} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="text-center text-muted py-16">No projects match this filter.</p>
      )}
    </>
  );
}
