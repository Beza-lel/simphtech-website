"use client";

export function FluidGradient({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 800 800"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="fluid-blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="80" />
          </filter>
        </defs>
        <g filter="url(#fluid-blur)">
          <circle className="animate-fluid-1" cx="400" cy="300" r="200" fill="rgba(94,15,186,0.35)" />
          <circle className="animate-fluid-2" cx="300" cy="500" r="180" fill="rgba(60,10,140,0.25)" />
          <circle className="animate-fluid-3" cx="550" cy="400" r="160" fill="rgba(130,40,220,0.2)" />
        </g>
      </svg>
    </div>
  );
}
