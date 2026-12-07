import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};
import { ClientLogos } from "@/components/ClientLogos";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Section } from "@/components/Section";
import { HeroRotatingText } from "@/components/HeroRotatingText";
import { AuroraBackground } from "@/components/AuroraBackground";
import { MagneticButton } from "@/components/MagneticButton";
import { TiltCard } from "@/components/TiltCard";
import { ScrollVelocity } from "@/components/ScrollVelocity";
import { HeroSection } from "@/components/motion/HeroSection";
import { FeaturedProject } from "@/components/motion/FeaturedProject";
import { TwoUpCards } from "@/components/motion/TwoUpCards";
import { ServicesMotion } from "@/components/motion/ServicesMotion";
import { TestimonialReveal } from "@/components/motion/TestimonialReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { ScaleReveal } from "@/components/motion/ScaleReveal";

const featuredSlugs = [
  "illmi-childrens-foundation",
  "aristeia-properties",
  "enived-air",
];

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => caseStudies.find((cs) => cs.slug === slug))
    .filter(Boolean);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Simph Tech",
          url: "https://simphtech.com",
          description: "Creative agency specialising in brand identity, web design, and digital solutions for ambitious brands across Africa.",
          image: "https://simphtech.com/og-image.jpg",
          telephone: "+234-902-659-3939",
          email: "info@simphtech.com",
          address: { "@type": "PostalAddress", addressCountry: "NG" },
          areaServed: { "@type": "Place", name: "Africa" },
          serviceType: ["Brand Identity", "Web Design", "Web Development", "UI/UX Design", "Creative Direction", "Digital Solutions"],
          priceRange: "$$",
        }}
      />
      {/* ─── Hero ─── */}
      <HeroSection />

      {/* ─── Client logos ─── */}
      <ClientLogos />

      {/* ─── Featured project - full-bleed module (Apple style) ─── */}
      <FeaturedProject />

      {/* ─── Two-up project grid (Apple side-by-side cards) ─── */}
      <TwoUpCards />

      {/* ─── More work CTA ─── */}
      <FadeIn className="py-10 text-center border-t border-border">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm text-accent-text hover:underline underline-offset-4 font-medium"
        >
          View all projects
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </FadeIn>

      {/* ─── Scroll-velocity marquee ─── */}
      <div className="py-8 border-y border-border select-none">
        <ScrollVelocity
          baseVelocity={-3}
          className="text-[clamp(2rem,5vw,4rem)] font-bold tracking-[-0.02em] text-foreground/[0.07]"
        >
          Brand Strategy · Visual Identity · Web Design · UX/UI · Motion Design · Creative Direction ·
        </ScrollVelocity>
      </div>

      {/* ─── Services ─── */}
      <ServicesMotion />

      {/* ─── Testimonial ─── */}
      <TestimonialReveal />

      {/* ─── CTA ─── */}
      <section className="relative overflow-hidden bg-surface">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center py-20 sm:py-28">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-4">
              Ready to build something remarkable?
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-muted text-lg mb-8 max-w-[500px] mx-auto">
              Let&apos;s talk about your brand, your goals, and how we can help you get there.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-full transition-colors"
              >
                Start a project
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </MagneticButton>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
