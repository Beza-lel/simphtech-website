"use client";

export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-[40%] -left-[20%] h-[70%] w-[70%] animate-aurora-1 rounded-full bg-accent/[0.07] blur-[120px]" />
      <div className="absolute -top-[20%] -right-[20%] h-[60%] w-[60%] animate-aurora-2 rounded-full bg-cyan/[0.04] blur-[120px]" />
    </div>
  );
}
