"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface VideoExpandProps {
  src?: string;
  alt?: string;
  zoom?: number;
  children?: React.ReactNode;
}

export function VideoExpand({ src, alt, zoom, children }: VideoExpandProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const width = useTransform(scrollYProgress, [0, 1], ["85%", "100%"]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <div ref={containerRef} className="py-8">
      <motion.div
        className="relative mx-auto aspect-video overflow-hidden bg-surface"
        style={{
          width,
          borderRadius,
          scale,
        }}
      >
        {src ? (
          <video
            autoPlay
            className="h-full w-full object-cover"
            loop
            muted
            playsInline
            src={src}
            aria-label={alt}
            style={zoom ? { transform: `scale(${zoom})` } : undefined}
          />
        ) : (
          children
        )}
      </motion.div>
    </div>
  );
}
