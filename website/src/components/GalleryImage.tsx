"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useCallback } from "react";

interface GalleryImageProps {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  natural?: boolean;
  fit?: "cover" | "contain";
  bg?: string;
}

export function GalleryImage({ src, alt, sizes, className = "", natural, fit = "cover", bg }: GalleryImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rawRotateX = useTransform(my, [0, 1], [3, -3]);
  const rawRotateY = useTransform(mx, [0, 1], [-3, 3]);
  const rotateX = useSpring(rawRotateX, { stiffness: 250, damping: 30 });
  const rotateY = useSpring(rawRotateY, { stiffness: 250, damping: 30 });
  const scale = useSpring(1, { stiffness: 300, damping: 30 });
  const glareX = useTransform(mx, [0, 1], [0, 100]);
  const glareY = useTransform(my, [0, 1], [0, 100]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
  );

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width);
      my.set((e.clientY - rect.top) / rect.height);
      scale.set(1.02);
    },
    [mx, my, scale],
  );

  const handleLeave = useCallback(() => {
    mx.set(0.5);
    my.set(0.5);
    scale.set(1);
  }, [mx, my, scale]);

  return (
    <motion.div
      ref={ref}
      className={`bg-surface rounded-xl overflow-hidden relative ${className}`}
      style={{ rotateX, rotateY, scale, transformPerspective: 800, backgroundColor: bg }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
    >
      {natural ? (
        <Image
          src={src}
          alt={alt}
          width={800}
          height={600}
          className="w-full h-auto"
          sizes={sizes ?? "(max-width: 768px) 50vw, 33vw"}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          className={fit === "contain" ? "object-contain" : "object-cover"}
          sizes={sizes ?? "(max-width: 768px) 50vw, 33vw"}
        />
      )}
      <motion.div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: glareBackground }}
      />
    </motion.div>
  );
}
