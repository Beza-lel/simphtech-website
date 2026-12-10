"use client";

import Image from "next/image";

const logoHeights: Record<string, string> = {
  "2xl": "h-20 sm:h-24",
  lg: "h-12 sm:h-14",
  md: "h-9 sm:h-10",
  xl: "h-14 sm:h-16",
};

const clients: {
  name: string;
  src: string;
  w: number;
  h: number;
  size?: "lg" | "xl" | "2xl";
}[] = [
  { h: 18, name: "MykroGrid", src: "/images/logos/mykrogrid.png", w: 87 },
  {
    h: 17,
    name: "Urabus Renewable Energies",
    src: "/images/logos/urabus.png",
    w: 53,
  },
  {
    h: 46,
    name: "Enived Air",
    size: "lg",
    src: "/images/logos/enived-air.svg",
    w: 144,
  },
  {
    h: 372,
    name: "Arcaza Group",
    size: "lg",
    src: "/images/logos/arcaza.svg",
    w: 915,
  },
  {
    h: 229,
    name: "Aristeia Properties",
    size: "2xl",
    src: "/images/logos/aristeia.svg",
    w: 500,
  },
  { h: 44, name: "Bristeg Co", src: "/images/logos/bristeg.svg", w: 128 },
  {
    h: 40,
    name: "Oko Oba Clean Energy",
    src: "/images/logos/okooba.png",
    w: 131,
  },
  {
    h: 365,
    name: "Resilient Communities Building Initiative",
    size: "lg",
    src: "/images/logos/resilient.png",
    w: 1000,
  },
  {
    h: 330,
    name: "Illmi Children's Foundation",
    src: "/images/logos/illmi.png",
    w: 787,
  },
  {
    h: 425,
    name: "Goldenmuv Leadership Academy",
    size: "2xl",
    src: "/images/logos/goldenmuv.svg",
    w: 944,
  },
];

function LogoSet({ offset }: { offset: number }) {
  return (
    <>
      {clients.map((client) => (
        <div
          className="flex shrink-0 items-center justify-center px-12 opacity-50 transition-opacity hover:opacity-80"
          key={`${client.name}-${offset}`}
        >
          <Image
            alt={client.name}
            className={`${logoHeights[client.size ?? "md"]} w-auto brightness-0 invert`}
            height={client.h}
            src={client.src}
            width={client.w}
          />
        </div>
      ))}
    </>
  );
}

export function ClientLogos() {
  return (
    <section className="overflow-hidden border-border border-y py-6">
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute top-0 right-0 bottom-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
        {/* Spacing lives on each logo, not as a flex gap, so the two sets are
            exactly equal halves and the -50% loop lands seamlessly. */}
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
          <LogoSet offset={0} />
          <div aria-hidden="true" className="flex items-center">
            <LogoSet offset={1} />
          </div>
        </div>
      </div>
    </section>
  );
}
