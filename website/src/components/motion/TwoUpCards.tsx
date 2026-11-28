"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TiltCard } from "@/components/TiltCard";

const ease = [0.22, 1, 0.36, 1] as const;

function CardReveal({
  children,
  direction,
  delay = 0,
}: {
  children: React.ReactNode;
  direction: "left" | "right";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-120px" });

  const xOffset = direction === "left" ? -80 : 80;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        isInView
          ? { opacity: 1, x: 0, rotateY: 0 }
          : { opacity: 0, x: xOffset, rotateY: direction === "left" ? 6 : -6 }
      }
      transition={{
        duration: 1,
        delay: isInView ? delay : 0,
        ease,
      }}
      style={{ transformPerspective: 1200 }}
    >
      {children}
    </motion.div>
  );
}

export function TwoUpCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <CardReveal direction="left">
        <div className="bg-surface">
          <div className="px-6 sm:px-10 pt-16 sm:pt-20 pb-6 text-center">
            <p className="text-accent-text text-sm font-medium mb-3">
              Aristeia Properties
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight mb-2">
              A full identity and website in a month.
            </h2>
            <Link
              href="/work/aristeia-properties"
              className="text-sm text-accent-text hover:underline underline-offset-4 font-medium"
            >
              View case study &gt;
            </Link>
          </div>
          <div className="px-6 sm:px-10 pb-10">
            <TiltCard className="relative rounded-xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/projects/aristeia-mockup.jpg"
                alt="Aristeia Properties lifestyle - couple on balcony"
                fill
                quality={90}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </TiltCard>
          </div>
        </div>
      </CardReveal>

      <CardReveal direction="right" delay={0.15}>
        <div>
          <div className="px-6 sm:px-10 pt-16 sm:pt-20 pb-6 text-center">
            <p className="text-accent-text text-sm font-medium mb-3">
              Enived Air
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight mb-2">
              A new standard for modern African air travel.
            </h2>
            <Link
              href="/work/enived-air"
              className="text-sm text-accent-text hover:underline underline-offset-4 font-medium"
            >
              View case study &gt;
            </Link>
          </div>
          <div className="px-6 sm:px-10 pb-10">
            <TiltCard className="relative rounded-xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/projects/enived-air-mockup.webp"
                alt="Enived Air brand identity and exhibition"
                fill
                quality={90}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </TiltCard>
          </div>
        </div>
      </CardReveal>
    </div>
  );
}
