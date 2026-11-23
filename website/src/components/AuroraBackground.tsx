"use client";

export function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full bg-accent/[0.07] blur-[120px] animate-aurora-1" />
      <div className="absolute -top-[20%] -right-[20%] w-[60%] h-[60%] rounded-full bg-cyan/[0.04] blur-[120px] animate-aurora-2" />
    </div>
  );
}
