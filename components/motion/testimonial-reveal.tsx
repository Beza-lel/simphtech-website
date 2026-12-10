"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const quote =
  "My company has engaged Simph Tech on two different occasions for two different projects; web design and branding. Both times, they delivered exceptional results that truly captured what we envisioned.";

export function TestimonialReveal() {
  return (
    <section>
      <div className="mx-auto max-w-[700px] px-4 py-20 text-center sm:px-6 sm:py-28">
        <motion.blockquote
          className="mb-8 text-foreground/90 text-xl leading-relaxed tracking-[-0.01em] sm:text-2xl lg:text-[1.75rem]"
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          &ldquo;{quote}&rdquo;
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.2, duration: 0.6, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="font-semibold">Adeola Adeyemi</p>
          <p className="mt-0.5 text-muted text-sm">
            Legal &amp; Commercial Manager, Urabus Renewable Energies
          </p>
        </motion.div>
      </div>
    </section>
  );
}
