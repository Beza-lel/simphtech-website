"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { AuroraBackground } from "@/components/aurora-background";
import { HeroRotatingText } from "@/components/hero-rotating-text";
import { MagneticButton } from "@/components/magnetic-button";

const ease = [0.22, 1, 0.36, 1] as const;

function LineReveal({
  children,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <motion.span
      className={`block ${className}`}
      initial={{ opacity: 0, y: 40 }}
      transition={{ delay, duration: 0.8, ease }}
      viewport={{ margin: "-100px", once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end start"],
    target: sectionRef,
  });

  const reduceMotion = useReducedMotion();
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 80]
  );

  return (
    <section className="relative overflow-hidden" ref={sectionRef}>
      <AuroraBackground />
      <div className="relative z-10 mx-auto max-w-[980px] px-4 pt-28 text-center sm:px-6 sm:pt-36 lg:pt-44">
        <h1 className="mb-4 font-bold text-[clamp(2rem,7vw,5rem)] leading-[1.08] tracking-[-0.025em]">
          <LineReveal className="whitespace-nowrap" delay={0.1}>
            We build brands that
          </LineReveal>
          <span className="block">
            <HeroRotatingText />
          </span>
        </h1>

        <motion.p
          className="mx-auto mb-8 max-w-[600px] text-lg text-muted sm:text-xl"
          initial={{ opacity: 0, y: 30 }}
          transition={{ delay: 0.5, duration: 0.8, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Strategic design, creative direction, and digital solutions for
          ambitious brands ready to stand out.
        </motion.p>

        <motion.div
          className="mb-6 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 24 }}
          transition={{ delay: 0.7, duration: 0.8, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <MagneticButton>
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
              href="/contact"
            >
              Book a call
              <svg
                aria-hidden="true"
                fill="none"
                height="14"
                viewBox="0 0 16 16"
                width="14"
              >
                <path
                  d="M3 8h10m0 0L9 4m4 4L9 12"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </Link>
          </MagneticButton>
          <Link
            className="inline-flex items-center gap-1 font-medium text-accent-text text-sm underline-offset-4 hover:underline"
            href="/work"
          >
            See our work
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

      {/* Hero showcase with parallax */}
      <div className="relative z-10 mx-auto max-w-[1120px] px-4 pt-6 pb-16 sm:px-6">
        <motion.div
          animate={{ opacity: 1, scale: 1, y: 0 }}
          initial={{ opacity: 0, scale: 0.88, y: 100 }}
          transition={{ delay: 0.3, duration: 1.2, ease }}
        >
          <motion.div className="will-change-transform" style={{ y: imageY }}>
            <div className="group relative cursor-pointer overflow-hidden rounded-2xl">
              <Image
                alt="Simph Tech showreel - brand identities and digital solutions"
                className="h-auto w-full"
                height={672}
                priority
                src="/images/hero-showcase.jpg"
                width={1200}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-sm transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                  <svg
                    aria-hidden="true"
                    className="ml-1 sm:h-7 sm:w-7"
                    fill="none"
                    height="24"
                    viewBox="0 0 24 24"
                    width="24"
                  >
                    <path
                      d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z"
                      fill="#111"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
