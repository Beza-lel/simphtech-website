"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useCallback } from "react";
import type { CaseStudy } from "@/lib/case-studies";

const mockupImages: Record<string, string> = {
  "aristeia-properties": "/images/projects/aristeia-mockup.jpg",
  "urabus-renewable-energies": "/images/projects/urabus-mockup.jpg",
  "arcaza-group": "/images/projects/arcaza-mockup.jpg",
  "mykrogrid-solutions": "/images/projects/mykrogrid-mockup.jpg",
  "enived-air": "/images/projects/enived-air-mockup.webp",
  "bristeg-co": "/images/projects/bristeg-mockup.jpg",
  "illmi-childrens-foundation": "/images/projects/illmi-mockup.webp",
  "goldenmuv-leadership-academy": "/images/projects/goldenmuv-mockup.webp",
};

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const imgSrc = mockupImages[study.slug];
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rawRotateX = useTransform(my, [0, 1], [4, -4]);
  const rawRotateY = useTransform(mx, [0, 1], [-4, 4]);
  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 25 });
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 25 });
  const glareX = useTransform(mx, [0, 1], [0, 100]);
  const glareY = useTransform(my, [0, 1], [0, 100]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.08) 0%, transparent 60%)`,
  );

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width);
      my.set((e.clientY - rect.top) / rect.height);
    },
    [mx, my],
  );

  const handleLeave = useCallback(() => {
    mx.set(0.5);
    my.set(0.5);
  }, [mx, my]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
    >
      <Link
        href={`/work/${study.slug}`}
        className="group block rounded-2xl overflow-hidden relative"
      >
        <div className="aspect-[16/10] relative overflow-hidden bg-surface">
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={`${study.client} project mockup`}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-muted-fg text-sm">{study.client}</span>
            </div>
          )}

          {/* Glare overlay */}
          <motion.div
            className="absolute inset-0 z-[5] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: glareBackground }}
          />

          {/* Default gradient - lighter, just enough for brand name */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-0" />

          {/* Hover gradient - stronger, for full text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-20">
            {/* Industry - slides up and fades in on hover */}
            <p className="text-xs text-white/60 mb-1 translate-y-3 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              {study.industry}
            </p>

            {/* Brand name - always visible, shifts up on hover */}
            <h3 className="font-semibold text-lg sm:text-xl text-white leading-snug transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
              {study.client}
            </h3>

            {/* Headline - slides up and fades in on hover */}
            <p className="text-sm text-white/80 leading-relaxed line-clamp-2 mt-1 max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:max-h-20 group-hover:opacity-100">
              {study.headline}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
