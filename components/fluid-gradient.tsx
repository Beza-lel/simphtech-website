"use client";

export function FluidGradient({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        aria-hidden="true"
        className="h-full w-full"
        viewBox="0 0 800 800"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="fluid-blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="80" />
          </filter>
        </defs>
        <g filter="url(#fluid-blur)">
          <circle
            className="animate-fluid-1"
            cx="400"
            cy="300"
            fill="rgba(94,15,186,0.35)"
            r="200"
          />
          <circle
            className="animate-fluid-2"
            cx="300"
            cy="500"
            fill="rgba(60,10,140,0.25)"
            r="180"
          />
          <circle
            className="animate-fluid-3"
            cx="550"
            cy="400"
            fill="rgba(130,40,220,0.2)"
            r="160"
          />
        </g>
      </svg>
    </div>
  );
}
