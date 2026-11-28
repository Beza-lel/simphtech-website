"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TiltCard } from "@/components/TiltCard";

const ease = [0.22, 1, 0.36, 1] as const;

export function FeaturedProject() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.section ref={sectionRef} className="bg-surface">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-20 sm:pt-28 pb-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease }}
          className="text-accent-text text-sm font-medium mb-3"
        >
          Illmi Children&apos;s Foundation
        </motion.p>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-3"
          >
            A compassionate brand for a foundation changing young lives.
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="text-muted text-lg mb-5"
        >
          Educate a child. Transform a nation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4, ease }}
          className="flex items-center justify-center gap-5"
        >
          <Link
            href="/work/illmi-childrens-foundation"
            className="text-sm text-accent-text hover:underline underline-offset-4 font-medium"
          >
            View case study &gt;
          </Link>
        </motion.div>
      </div>

      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-16">
        <motion.div
          style={{
            scale: imageScale,
            y: imageY,
            opacity: imageOpacity,
          }}
          className="will-change-transform"
        >
          <TiltCard className="relative rounded-2xl overflow-hidden aspect-[3/2]">
            <Image
              src="/images/projects/illmi-mockup.webp"
              alt="Illmi Children's Foundation event registration desk with branded materials"
              width={1280}
              height={853}
              quality={90}
              className="w-full h-full object-cover"
              sizes="(max-width: 1200px) 100vw, 1120px"
            />
          </TiltCard>
        </motion.div>
      </div>
    </motion.section>
  );
}
