"use client";

import Image from "next/image";

const clients: {
  name: string;
  src: string;
  w: number;
  h: number;
  size?: "lg" | "xl" | "2xl";
}[] = [
  { name: "MykroGrid", src: "/images/logos/mykrogrid.png", w: 87, h: 18 },
  { name: "Urabus Renewable Energies", src: "/images/logos/urabus.png", w: 53, h: 17 },
  { name: "Enived Air", src: "/images/logos/enived-air.svg", w: 144, h: 46, size: "lg" },
  { name: "Arcaza Group", src: "/images/logos/arcaza.svg", w: 915, h: 372, size: "lg" },
  { name: "Aristeia Properties", src: "/images/logos/aristeia.svg", w: 500, h: 229, size: "2xl" },
  { name: "Bristeg Co", src: "/images/logos/bristeg.svg", w: 128, h: 44 },
  { name: "Oko Oba Clean Energy", src: "/images/logos/okooba.png", w: 131, h: 40 },
  { name: "Resilient Communities Building Initiative", src: "/images/logos/resilient.png", w: 1000, h: 365, size: "lg" },
  { name: "Illmi Children's Foundation", src: "/images/logos/illmi.png", w: 787, h: 330 },
  { name: "Goldenmuv Leadership Academy", src: "/images/logos/goldenmuv.svg", w: 944, h: 425, size: "2xl" },
];

function LogoSet({ offset }: { offset: number }) {
  return (
    <>
      {clients.map((client, i) => (
        <div
          key={`${client.name}-${offset}-${i}`}
          className="shrink-0 flex items-center justify-center px-6 opacity-50 hover:opacity-80 transition-opacity"
        >
          <Image
            src={client.src}
            alt={client.name}
            width={client.w}
            height={client.h}
            className={`${client.size === "2xl" ? "h-20 sm:h-24" : client.size === "xl" ? "h-14 sm:h-16" : client.size === "lg" ? "h-12 sm:h-14" : "h-9 sm:h-10"} w-auto brightness-0 invert`}
          />
        </div>
      ))}
    </>
  );
}

export function ClientLogos() {
  return (
    <section className="py-12 border-y border-border overflow-hidden">
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex animate-marquee w-max gap-12 items-center">
          <LogoSet offset={0} />
          <LogoSet offset={1} />
        </div>
      </div>
    </section>
  );
}
