"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";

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
  const xOffset = direction === "left" ? -80 : 80;

  return (
    <motion.div
      initial={{
        opacity: 0,
        rotateY: direction === "left" ? 6 : -6,
        x: xOffset,
      }}
      style={{ transformPerspective: 1200 }}
      transition={{ delay, duration: 1, ease }}
      viewport={{ margin: "-120px", once: true }}
      whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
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
          <div className="px-6 pt-16 pb-6 text-center sm:px-10 sm:pt-20">
            <p className="mb-3 font-medium text-accent-text text-sm">
              Aristeia Properties
            </p>
            <h2 className="mb-2 font-bold text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">
              A full identity and website in a month.
            </h2>
            <Link
              className="font-medium text-accent-text text-sm underline-offset-4 hover:underline"
              href="/work/aristeia-properties"
            >
              View case study &gt;
            </Link>
          </div>
          <div className="px-6 pb-10 sm:px-10">
            <TiltCard className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                alt="Aristeia Properties lifestyle - couple on balcony"
                className="object-cover"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 50vw"
                src="/images/projects/aristeia-mockup.jpg"
              />
            </TiltCard>
          </div>
        </div>
      </CardReveal>

      <CardReveal delay={0.15} direction="right">
        <div>
          <div className="px-6 pt-16 pb-6 text-center sm:px-10 sm:pt-20">
            <p className="mb-3 font-medium text-accent-text text-sm">
              Enived Air
            </p>
            <h2 className="mb-2 font-bold text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">
              A new standard for modern African air travel.
            </h2>
            <Link
              className="font-medium text-accent-text text-sm underline-offset-4 hover:underline"
              href="/work/enived-air"
            >
              View case study &gt;
            </Link>
          </div>
          <div className="px-6 pb-10 sm:px-10">
            <TiltCard className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                alt="Enived Air brand identity and exhibition"
                className="object-cover"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 50vw"
                src="/images/projects/enived-air-mockup.webp"
              />
            </TiltCard>
          </div>
        </div>
      </CardReveal>
    </div>
  );
}
