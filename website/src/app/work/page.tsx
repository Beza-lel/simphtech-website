import type { Metadata } from "next";
import { caseStudies } from "@/lib/case-studies";
import { WorkGrid } from "@/components/WorkGrid";
import { Section } from "@/components/Section";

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
      <section className="pt-28 sm:pt-36 pb-6">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center">
          <p className="text-accent-text text-sm font-medium mb-3">Our Work</p>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-[-0.025em] leading-tight mb-4">
            Brands built to perform
          </h1>
          <p className="text-lg text-muted max-w-[600px] mx-auto">
            Every project starts with a business problem and ends with a measurable result. Here&apos;s what that looks like.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
          <WorkGrid
            studies={caseStudies}
            industries={industries}
            serviceTypes={serviceTypes}
          />
        </div>
      </Section>
    </>
  );
}
