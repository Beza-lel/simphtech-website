"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { TiltCard } from "@/components/tilt-card";

const ease = [0.22, 1, 0.36, 1] as const;

export function FeaturedProject() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    offset: ["start end", "center center"],
    target: sectionRef,
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.section className="bg-surface" ref={sectionRef}>
      <div className="mx-auto max-w-[980px] px-4 pt-20 pb-6 text-center sm:px-6 sm:pt-28">
        <motion.p
          className="mb-3 font-medium text-accent-text text-sm"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Illmi Children&apos;s Foundation
        </motion.p>

        <motion.h2
          className="mb-3 font-bold text-3xl leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]"
          initial={{ opacity: 0, y: 40 }}
          transition={{ delay: 0.1, duration: 0.9, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          A compassionate brand for a foundation changing young lives.
        </motion.h2>

        <motion.p
          className="mb-5 text-lg text-muted"
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.3, duration: 0.7, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Educate a child. Transform a nation.
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-5"
          initial={{ opacity: 0, y: 16 }}
          transition={{ delay: 0.4, duration: 0.6, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <Link
            className="font-medium text-accent-text text-sm underline-offset-4 hover:underline"
            href="/work/illmi-childrens-foundation"
          >
            View case study &gt;
          </Link>
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1120px] px-4 pb-16 sm:px-6">
        <motion.div
          className="will-change-transform"
          style={{
            opacity: imageOpacity,
            scale: imageScale,
            y: imageY,
          }}
        >
          <TiltCard className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              alt="Illmi Children's Foundation event registration desk with branded materials"
              className="h-full w-full object-cover"
              height={853}
              quality={90}
              sizes="(max-width: 1200px) 100vw, 1120px"
              src="/images/projects/illmi-mockup.webp"
              width={1280}
            />
          </TiltCard>
        </motion.div>
      </div>
    </motion.section>
  );
}
