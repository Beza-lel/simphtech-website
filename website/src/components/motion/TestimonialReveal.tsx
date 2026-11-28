"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const quoteLines = [
  "My company has engaged Simph Tech on two different occasions for two different projects; web design and branding.",
  "Both times, they delivered exceptional results that truly captured what we envisioned.",
];

export function TestimonialReveal() {
  return (
    <section>
      <div className="mx-auto max-w-[700px] px-4 sm:px-6 text-center py-20 sm:py-28">
        <blockquote className="text-xl sm:text-2xl lg:text-[1.75rem] leading-relaxed tracking-[-0.01em] mb-8 text-foreground/90">
          <span className="inline">&ldquo;</span>
          {quoteLines.map((line, i) => (
            <span key={i} className="inline">
              <span className="overflow-hidden inline-block align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: i * 0.14, ease }}
                >
                  {line}
                </motion.span>
              </span>
              {i < quoteLines.length - 1 ? " " : ""}
            </span>
          ))}
          <span className="inline">&rdquo;</span>
        </blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4, ease }}
        >
          <p className="font-semibold">Adeola Adeyemi</p>
          <p className="text-sm text-muted mt-0.5">
            Legal &amp; Commercial Manager, Urabus Renewable Energies
          </p>
        </motion.div>
      </div>
    </section>
  );
}
