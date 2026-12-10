import type { Metadata } from "next";
import Link from "next/link";
import { ClientLogos } from "@/components/client-logos";
import { JsonLd } from "@/components/json-ld";
import { MagneticButton } from "@/components/magnetic-button";
import { FadeIn } from "@/components/motion/fade-in";
import { FeaturedProject } from "@/components/motion/featured-project";
import { HeroSection } from "@/components/motion/hero-section";
import { ServicesMotion } from "@/components/motion/services-motion";
import { TestimonialReveal } from "@/components/motion/testimonial-reveal";
import { TwoUpCards } from "@/components/motion/two-up-cards";
import { ScrollVelocity } from "@/components/scroll-velocity";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          address: { "@type": "PostalAddress", addressCountry: "NG" },
          areaServed: { "@type": "Place", name: "Africa" },
          description:
            "Creative agency specialising in brand identity, web design, and digital solutions for ambitious brands across Africa.",
          email: "info@simphtech.com",
          image: "https://simphtech.com/opengraph-image",
          name: "Simph Tech",
          priceRange: "$$",
          serviceType: [
            "Brand Identity",
            "Web Design",
            "Web Development",
            "UI/UX Design",
            "Creative Direction",
            "Digital Solutions",
          ],
          telephone: "+234-902-659-3939",
          url: "https://simphtech.com",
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
      <FadeIn className="border-border border-t py-10 text-center">
        <Link
          className="inline-flex items-center gap-2 font-medium text-accent-text text-sm underline-offset-4 hover:underline"
          href="/work"
        >
          View all projects
          <svg
            aria-hidden="true"
            fill="none"
            height="12"
            viewBox="0 0 16 16"
            width="12"
          >
            <path
              d="M6 4l4 4-4 4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        </Link>
      </FadeIn>

      {/* ─── Scroll-velocity marquee ─── */}
      <div className="select-none border-border border-y py-8">
        <ScrollVelocity
          baseVelocity={-3}
          className="font-bold text-[clamp(2rem,5vw,4rem)] text-foreground/[0.07] tracking-[-0.02em]"
        >
          Brand Strategy · Visual Identity · Web Design · UX/UI · Motion Design
          · Creative Direction ·
        </ScrollVelocity>
      </div>

      {/* ─── Services ─── */}
      <ServicesMotion />

      {/* ─── Testimonial ─── */}
      <TestimonialReveal />

      {/* ─── CTA ─── */}
      <section className="relative overflow-hidden bg-surface">
        <div className="mx-auto max-w-[980px] px-4 py-20 text-center sm:px-6 sm:py-28">
          <FadeIn>
            <h2 className="mb-4 font-bold text-3xl leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
              Ready to build something remarkable?
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="mx-auto mb-8 max-w-[500px] text-lg text-muted">
              Let&apos;s talk about your brand, your goals, and how we can help
              you get there.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <MagneticButton>
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
                href="/contact"
              >
                Start a project
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="14"
                  viewBox="0 0 16 16"
                  width="14"
                >
                  <path
                    d="M3 8h10m0 0L9 4m4 4L9 12"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </Link>
            </MagneticButton>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
