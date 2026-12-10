"use client";

import { motion, useSpring } from "motion/react";
import Image from "next/image";
import { useCallback } from "react";
import { useTilt } from "@/hooks/use-tilt";

interface GalleryImageProps {
  alt: string;
  bg?: string;
  className?: string;
  fit?: "cover" | "contain";
  natural?: boolean;
  sizes?: string;
  src: string;
}

export function GalleryImage({
  src,
  alt,
  sizes,
  className = "",
  natural,
  fit = "cover",
  bg,
}: GalleryImageProps) {
  const tilt = useTilt({
    damping: 30,
    deg: 3,
    glareAlpha: 0.1,
    glareSize: 50,
    stiffness: 250,
  });
  const scale = useSpring(1, { damping: 30, stiffness: 300 });

  const { handleMouseMove: tiltMove, handleMouseLeave: tiltLeave } = tilt;
  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      tiltMove(e);
      scale.set(1.02);
    },
    [tiltMove, scale]
  );

  const handleLeave = useCallback(() => {
    tiltLeave();
    scale.set(1);
  }, [tiltLeave, scale]);

  return (
    <motion.div
      className={`group relative overflow-hidden rounded-xl bg-surface ${className}`}
      onMouseLeave={handleLeave}
      onMouseMove={handleMouse}
      ref={tilt.ref}
      style={{
        backgroundColor: bg,
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        scale,
        transformPerspective: 800,
      }}
    >
      {natural ? (
        <Image
          alt={alt}
          className="h-auto w-full"
          height={600}
          sizes={sizes ?? "(max-width: 768px) 50vw, 33vw"}
          src={src}
          width={800}
        />
      ) : (
        <Image
          alt={alt}
          className={fit === "contain" ? "object-contain" : "object-cover"}
          fill
          sizes={sizes ?? "(max-width: 768px) 50vw, 33vw"}
          src={src}
        />
      )}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: tilt.glareBackground }}
      />
    </motion.div>
  );
}
