import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";
import { ClientLogos } from "@/components/ClientLogos";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Section } from "@/components/Section";
import { HeroRotatingText } from "@/components/HeroRotatingText";
import { AuroraBackground } from "@/components/AuroraBackground";
import { MagneticButton } from "@/components/MagneticButton";
import { TiltCard } from "@/components/TiltCard";
import { ScrollVelocity } from "@/components/ScrollVelocity";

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
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden">
        <AuroraBackground />
        <div className="relative z-10 mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-28 sm:pt-36 lg:pt-44">
          <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-bold tracking-[-0.025em] leading-[1.08] mb-4">
            We build brands that
            <br />
            <HeroRotatingText />
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-[600px] mx-auto mb-8">
            Strategic design, creative direction, and digital solutions
            for ambitious brands ready to stand out.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-full transition-colors"
              >
                Book a call
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </MagneticButton>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-sm text-accent-text hover:underline underline-offset-4 font-medium"
            >
              See our work
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Hero showcase - video placeholder */}
        <div className="relative z-10 max-w-[1120px] mx-auto px-4 sm:px-6 pb-16 pt-6">
          <div className="group relative rounded-2xl overflow-hidden cursor-pointer">
            <Image
              src="/images/hero-showcase.jpg"
              alt="Simph Tech showreel - brand identities and digital solutions"
              width={1200}
              height={672}
              className="w-full h-auto"
              priority
            />
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
              <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur-sm shadow-lg transition-transform group-hover:scale-110">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="ml-1 sm:w-7 sm:h-7"
                >
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z" fill="#111" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Client logos ─── */}
      <ClientLogos />

      {/* ─── Featured project - full-bleed module (Apple style) ─── */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-20 sm:pt-28 pb-6">
          <p className="text-accent-text text-sm font-medium mb-3">Illmi Children&apos;s Foundation</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-3">
            A compassionate brand for a foundation changing young lives.
          </h2>
          <p className="text-muted text-lg mb-5">
            Educate a child. Transform a nation.
          </p>
          <div className="flex items-center justify-center gap-5">
            <Link href="/work/illmi-childrens-foundation" className="text-sm text-accent-text hover:underline underline-offset-4 font-medium">
              View case study &gt;
            </Link>
          </div>
        </div>
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-16">
          <TiltCard className="relative rounded-2xl overflow-hidden aspect-[3/2]">
            <Image
              src="/images/projects/illmi-mockup.webp"
              alt="Illmi Children's Foundation event registration desk with branded materials"
              width={1280}
              height={853}
              quality={90}
              className="w-full h-full object-cover"
              sizes="(max-width: 1200px) 100vw, 1120px"
            />
          </TiltCard>
        </div>
      </Section>

      {/* ─── Two-up project grid (Apple side-by-side cards) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        <Section className="bg-surface">
          <div className="px-6 sm:px-10 pt-16 sm:pt-20 pb-6 text-center">
            <p className="text-accent-text text-sm font-medium mb-3">Aristeia Properties</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight mb-2">
              A full identity and website in a month.
            </h2>
            <Link href="/work/aristeia-properties" className="text-sm text-accent-text hover:underline underline-offset-4 font-medium">
              View case study &gt;
            </Link>
          </div>
          <div className="px-6 sm:px-10 pb-10">
            <TiltCard className="relative rounded-xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/projects/aristeia-mockup.jpg"
                alt="Aristeia Properties lifestyle - couple on balcony"
                fill
                quality={90}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </TiltCard>
          </div>
        </Section>

        <Section>
          <div className="px-6 sm:px-10 pt-16 sm:pt-20 pb-6 text-center">
            <p className="text-accent-text text-sm font-medium mb-3">Enived Air</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight mb-2">
              A new standard for modern African air travel.
            </h2>
            <Link href="/work/enived-air" className="text-sm text-accent-text hover:underline underline-offset-4 font-medium">
              View case study &gt;
            </Link>
          </div>
          <div className="px-6 sm:px-10 pb-10">
            <TiltCard className="relative rounded-xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/projects/enived-air-mockup.webp"
                alt="Enived Air brand identity and exhibition"
                fill
                quality={90}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </TiltCard>
          </div>
        </Section>
      </div>

      {/* ─── More work CTA ─── */}
      <div className="py-10 text-center border-t border-border">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm text-accent-text hover:underline underline-offset-4 font-medium"
        >
          View all projects
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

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
      <Section className="bg-surface">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-20 sm:pt-28 pb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-4">
            Everything your brand needs to grow.
          </h2>
          <p className="text-muted text-lg max-w-[600px] mx-auto mb-14">
            From the first brand workshop to your site going live, we handle it end to end.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 text-left max-w-[720px] mx-auto">
            {[
              {
                title: "Brand & Visual Identity",
                desc: "Logo, guidelines, and a visual system that makes your brand unmistakable.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                ),
              },
              {
                title: "Website & Digital Presence",
                desc: "Responsive, fast websites that convert visitors into clients.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8" />
                    <path d="M12 17v4" />
                  </svg>
                ),
              },
              {
                title: "Product & Experience Design",
                desc: "UI/UX, prototypes, and design systems that people want to use.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
                  </svg>
                ),
              },
              {
                title: "Creative Content & Marketing",
                desc: "Social, motion, and campaign visuals that cut through the noise.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M12 18v-6" />
                    <path d="M9 15l3-3 3 3" />
                  </svg>
                ),
              },
            ].map((s) => (
              <div key={s.title}>
                <div className="text-accent-text mb-3">{s.icon}</div>
                <h3 className="font-semibold text-lg mb-1.5">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm text-accent-text hover:underline underline-offset-4 font-medium"
            >
              Explore all services
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </Section>

      {/* ─── Testimonial ─── */}
      <Section>
        <div className="mx-auto max-w-[700px] px-4 sm:px-6 text-center py-20 sm:py-28">
          <blockquote className="text-xl sm:text-2xl lg:text-[1.75rem] leading-relaxed tracking-[-0.01em] mb-8 text-foreground/90">
            &ldquo;My company has engaged Simph Tech on two different occasions for two different
            projects; web design and branding. Both times, they delivered exceptional results that
            truly captured what we envisioned.&rdquo;
          </blockquote>
          <p className="font-semibold">Adeola Adeyemi</p>
          <p className="text-sm text-muted mt-0.5">
            Legal &amp; Commercial Manager, Urabus Renewable Energies
          </p>
        </div>
      </Section>

      {/* ─── CTA ─── */}
      <section className="relative overflow-hidden bg-surface">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center py-20 sm:py-28">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-4">
            Ready to build something remarkable?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-[500px] mx-auto">
            Let&apos;s talk about your brand, your goals, and how we can help you get there.
          </p>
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
        </div>
      </section>
    </>
  );
}
