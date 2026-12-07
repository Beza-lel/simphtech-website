import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { MagneticButton } from "@/components/MagneticButton";
import { ServiceCard } from "@/components/ServiceCard";
import { ScrollVelocity } from "@/components/ScrollVelocity";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand strategy, visual identity, website design, digital solutions, and practical training from Simph Tech.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Our Services | Simph Tech",
    description: "Brand strategy, visual identity, website design, UI/UX, and digital solutions for ambitious brands.",
  },
};

const services = [
  {
    title: "Brand & Visual Identity",
    description:
      "We build the foundation - logo, colour, typography, and brand guidelines - so your brand looks, sounds, and feels consistent everywhere it shows up.",
    items: [
      "Logo Design",
      "Brand Identity Systems",
      "Brand Guidelines",
      "Corporate Profiles",
      "Pitch Decks",
      "Campaign Identity",
      "Marketing Collateral",
      "Branded Templates",
    ],
    icon: "layers",
  },
  {
    title: "Website & Digital Presence",
    description:
      "Fast, responsive websites that look sharp and convert. Whether it's a corporate site, a portfolio, or a full e-commerce build, we handle design and development end to end.",
    items: [
      "Corporate Websites",
      "Landing Pages",
      "Portfolio Websites",
      "E-commerce Websites",
      "Website Redesigns",
      "Digital Brand Presence",
    ],
    icon: "monitor",
  },
  {
    title: "Technology & Digital Solutions",
    description:
      "Beyond design - we build the systems, platforms, and automation that make your business run smarter.",
    items: [
      "Web Development",
      "Software Development",
      "Digital Platforms",
      "Automation",
      "Technical Implementation",
      "Business Process Solutions",
    ],
    icon: "code",
  },
  {
    title: "Product & Digital Experience Design",
    description:
      "We design digital products people actually enjoy using - from initial user research through to polished, production-ready interfaces.",
    items: [
      "UI/UX Design",
      "Mobile App Design",
      "Web App Design",
      "Product Strategy",
      "Prototypes & User Flows",
      "Design Systems",
    ],
    icon: "pen",
  },
  {
    title: "Creative Content & Marketing Design",
    description:
      "Campaign visuals, social media design, motion graphics - the creative assets that make your brand visible and memorable.",
    items: [
      "Social Media Designs",
      "Ad Creatives",
      "Presentation Design",
      "Motion Graphics",
      "Campaign Visuals",
      "Launch Graphics",
      "Promotional Materials",
    ],
    icon: "sparkle",
  },
  {
    title: "Business & Technology Training",
    description:
      "Practical, hands-on training for businesses, teams, and tech enthusiasts - from design tools to digital systems to modern workflows.",
    items: [
      "Design Tool Training",
      "Digital Systems Workshops",
      "Modern Workflow Training",
      "Team Upskilling",
    ],
    icon: "graduation",
  },
];

const serviceSchemas = services.map((s) => ({
  "@type": "Service",
  name: s.title,
  description: s.description,
  provider: {
    "@type": "Organization",
    name: "Simph Tech",
    url: "https://simphtech.com",
  },
}));

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Simph Tech offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Simph Tech offers brand and visual identity design, website design and development, technology and digital solutions, product and digital experience design (UI/UX), creative content and marketing design, and business and technology training.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a brand identity project take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Timelines vary by scope, but most brand identity projects take 3 to 8 weeks from discovery through to final delivery. Projects that include a website are typically completed within 4 to 8 weeks.",
      },
    },
    {
      "@type": "Question",
      name: "Does Simph Tech build websites as well as brand identities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Simph Tech handles both brand identity and web design/development end to end, from the first brand workshop to the site going live. This includes responsive corporate websites, landing pages, portfolios, and e-commerce builds.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Simph Tech based?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Simph Tech is based in Nigeria and works with clients across Africa and beyond.",
      },
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Simph Tech Services",
          itemListElement: serviceSchemas.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: s,
          })),
        }}
      />
      <JsonLd data={faqJsonLd} />
      {/* ─── Hero ─── */}
      <section className="pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-20">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center">
          <p className="text-accent-text text-sm font-medium mb-3 tracking-wide uppercase">
            Our Services
          </p>
          <h1 className="text-[clamp(2.25rem,6vw,4.25rem)] font-bold tracking-[-0.025em] leading-[1.08] mb-4">
            Everything your{" "}
            <br className="sm:hidden" />
            brand
            <br className="hidden sm:inline" />
            {" "}needs to{" "}
            <br className="sm:hidden" />
            grow.
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-[600px] mx-auto mb-8">
            From the first brand workshop to your site going live, we handle it end to end. Here&apos;s what we bring.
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

      {/* ─── Scroll-velocity marquee ─── */}
      <div className="py-6 border-y border-border select-none">
        <ScrollVelocity
          baseVelocity={-3}
          className="text-[clamp(1.5rem,4vw,3rem)] font-bold tracking-[-0.02em] text-foreground/[0.07]"
        >
          Brand Strategy · Visual Identity · Web Design · UX/UI · Motion Design · Creative Direction · Development ·
        </ScrollVelocity>
      </div>

      {/* ─── Service cards ─── */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-0">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                items={service.items}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process section ─── */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center pt-20 sm:pt-28 pb-20 sm:pb-28">
          <p className="text-accent-text text-sm font-medium mb-3 tracking-wide uppercase">
            How we work
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-14">
            Simple process,
            <br />
            serious results.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-left">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "We learn your business, your audience, and what success looks like. This shapes everything that follows.",
              },
              {
                step: "02",
                title: "Create",
                desc: "Strategy turns into design. We explore directions, refine with your input, and build the final deliverables.",
              },
              {
                step: "03",
                title: "Launch",
                desc: "Your brand goes live - polished, tested, and ready. We hand over everything and make sure you can run with it.",
              },
            ].map((p) => (
              <Section key={p.step}>
                <div className="relative pl-5 border-l-2 border-accent/30">
                  <span className="text-accent-text text-xs font-semibold tracking-widest">{p.step}</span>
                  <h3 className="font-bold text-xl mt-2 mb-2">{p.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
                </div>
              </Section>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── CTA ─── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center py-20 sm:py-28">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-4">
            Not sure which service you need?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-[500px] mx-auto">
            Book a call and we&apos;ll figure it out together. No commitment, no hard sell.
          </p>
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
        </div>
      </section>
    </>
  );
}
