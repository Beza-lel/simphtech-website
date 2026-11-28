import type { Metadata } from "next";
import { caseStudies } from "@/lib/case-studies";
import { WorkGrid } from "@/components/WorkGrid";
import { WorkHero } from "@/components/motion/WorkHero";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Case studies from Simph Tech - brand identities, websites, and digital solutions for ambitious companies across Africa.",
};

const industries = Array.from(new Set(caseStudies.map((cs) => cs.industry)));
const serviceTypes = Array.from(
  new Set(caseStudies.flatMap((cs) => cs.tags))
);

export default function WorkPage() {
  return (
    <>
      <WorkHero />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <WorkGrid
          studies={caseStudies}
          industries={industries}
          serviceTypes={serviceTypes}
        />
      </div>
    </>
  );
}
