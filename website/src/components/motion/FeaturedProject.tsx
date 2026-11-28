"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { TiltCard } from "@/components/TiltCard";

const ease = [0.22, 1, 0.36, 1] as const;

export function FeaturedProject() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isTextInView = useInView(textRef, { margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.section ref={sectionRef} className="bg-surface">
      <div ref={textRef} className="mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-20 sm:pt-28 pb-6">
        <motion.p
          initial={false}
          animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: isTextInView ? 0 : 0, ease }}
          className="text-accent-text text-sm font-medium mb-3"
        >
          Illmi Children&apos;s Foundation
        </motion.p>

        <div className="overflow-hidden">
          <motion.h2
            initial={false}
            animate={isTextInView ? { y: 0 } : { y: "110%" }}
            transition={{ duration: 0.9, delay: isTextInView ? 0.1 : 0, ease }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-3"
          >
            A compassionate brand for a foundation changing young lives.
          </motion.h2>
        </div>

        <motion.p
          initial={false}
          animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: isTextInView ? 0.3 : 0, ease }}
          className="text-muted text-lg mb-5"
        >
          Educate a child. Transform a nation.
        </motion.p>

        <motion.div
          initial={false}
          animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: isTextInView ? 0.4 : 0, ease }}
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
