"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { HeroRotatingText } from "@/components/HeroRotatingText";
import { AuroraBackground } from "@/components/AuroraBackground";
import { MagneticButton } from "@/components/MagneticButton";

const ease = [0.22, 1, 0.36, 1] as const;

function LineReveal({
  children,
  isInView,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  isInView: boolean;
  delay: number;
  className?: string;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={false}
        animate={isInView ? { y: 0 } : { y: "120%" }}
        transition={{ duration: 1, delay: isInView ? delay : 0, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <AuroraBackground />
      <div ref={contentRef} className="relative z-10 mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-28 sm:pt-36 lg:pt-44">
        <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-bold tracking-[-0.025em] leading-[1.08] mb-4">
          <LineReveal isInView={isInView} delay={0.1}>We build brands that</LineReveal>
          <span className="block">
            <HeroRotatingText />
          </span>
        </h1>

        <motion.p
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: isInView ? 0.5 : 0, ease }}
          className="text-lg sm:text-xl text-muted max-w-[600px] mx-auto mb-8"
        >
          Strategic design, creative direction, and digital solutions
          for ambitious brands ready to stand out.
        </motion.p>

        <motion.div
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, delay: isInView ? 0.7 : 0, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
        >
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-full transition-colors"
            >
              Book a call
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </MagneticButton>
          <Link
            href="/work"
            className="inline-flex items-center gap-1 text-sm text-accent-text hover:underline underline-offset-4 font-medium"
          >
            See our work
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>

      {/* Hero showcase with parallax */}
      <div className="relative z-10 max-w-[1120px] mx-auto px-4 sm:px-6 pb-16 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
        >
          <motion.div
            style={{ y: imageY }}
            className="will-change-transform"
          >
            <div className="group relative rounded-2xl overflow-hidden cursor-pointer">
              <Image
                src="/images/hero-showcase.jpg"
                alt="Simph Tech showreel - brand identities and digital solutions"
                width={1200}
                height={672}
                className="w-full h-auto"
                priority
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur-sm shadow-lg transition-transform group-hover:scale-110">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="ml-1 sm:w-7 sm:h-7"
                  >
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z" fill="#111" />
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
