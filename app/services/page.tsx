import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { MagneticButton } from "@/components/magnetic-button";
import { ScrollVelocity } from "@/components/scroll-velocity";
import { Section } from "@/components/section";
import { ServiceCard } from "@/components/service-card";

export const metadata: Metadata = {
  alternates: {
    canonical: "/services",
  },
  description:
    "Brand strategy, visual identity, website design, digital solutions, and practical training from Simph Tech.",
  openGraph: {
    description:
      "Brand strategy, visual identity, website design, digital solutions, and practical training.",
    title: "Services | Simph Tech",
    url: "/services",
  },
  title: "Services",
};

const services = [
  {
    description:
      "We build the foundation - logo, colour, typography, and brand guidelines - so your brand looks, sounds, and feels consistent everywhere it shows up.",
    icon: "layers",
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
    title: "Brand & Visual Identity",
  },
  {
    description:
      "Fast, responsive websites that look sharp and convert. Whether it's a corporate site, a portfolio, or a full e-commerce build, we handle design and development end to end.",
    icon: "monitor",
    items: [
      "Corporate Websites",
      "Landing Pages",
      "Portfolio Websites",
      "E-commerce Websites",
      "Website Redesigns",
      "Digital Brand Presence",
    ],
    title: "Website & Digital Presence",
  },
  {
    description:
      "Beyond design - we build the systems, platforms, and automation that make your business run smarter.",
    icon: "code",
    items: [
      "Web Development",
      "Software Development",
      "Digital Platforms",
      "Automation",
      "Technical Implementation",
      "Business Process Solutions",
    ],
    title: "Technology & Digital Solutions",
  },
  {
    description:
      "We design digital products people actually enjoy using - from initial user research through to polished, production-ready interfaces.",
    icon: "pen",
    items: [
      "UI/UX Design",
      "Mobile App Design",
      "Web App Design",
      "Product Strategy",
      "Prototypes & User Flows",
      "Design Systems",
    ],
    title: "Product & Digital Experience Design",
  },
  {
    description:
      "Campaign visuals, social media design, motion graphics - the creative assets that make your brand visible and memorable.",
    icon: "sparkle",
    items: [
      "Social Media Designs",
      "Ad Creatives",
      "Presentation Design",
      "Motion Graphics",
      "Campaign Visuals",
      "Launch Graphics",
      "Promotional Materials",
    ],
    title: "Creative Content & Marketing Design",
  },
  {
    description:
      "Practical, hands-on training for businesses, teams, and tech enthusiasts - from design tools to digital systems to modern workflows.",
    icon: "graduation",
    items: [
      "Design Tool Training",
      "Digital Systems Workshops",
      "Modern Workflow Training",
      "Team Upskilling",
    ],
    title: "Business & Technology Training",
  },
];

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    item: {
      "@type": "Service",
      description: service.description,
      name: service.title,
      provider: {
        "@type": "Organization",
        name: "Simph Tech",
        url: "https://simphtech.com",
      },
    },
    position: index + 1,
  })),
  name: "Simph Tech Services",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Simph Tech offers brand and visual identity design, website design and development, technology and digital solutions, product and digital experience design (UI/UX), creative content and marketing design, and business and technology training.",
      },
      name: "What services does Simph Tech offer?",
    },
    {
      "@type": "Question",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Timelines vary by scope, but most brand identity projects take 3 to 8 weeks from discovery through to final delivery. Projects that include a website are typically completed within 4 to 8 weeks.",
      },
      name: "How long does a brand identity project take?",
    },
    {
      "@type": "Question",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Simph Tech handles both brand identity and web design/development end to end, from the first brand workshop to the site going live. This includes responsive corporate websites, landing pages, portfolios, and e-commerce builds.",
      },
      name: "Does Simph Tech build websites as well as brand identities?",
    },
    {
      "@type": "Question",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Simph Tech is based in Nigeria and works with clients across Africa and beyond.",
      },
      name: "Where is Simph Tech based?",
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      <JsonLd data={faqJsonLd} />
      {/* ─── Hero ─── */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44">
        <div className="mx-auto max-w-[980px] px-4 text-center sm:px-6">
          <p className="mb-3 font-medium text-accent-text text-sm uppercase tracking-wide">
            Our Services
          </p>
          <h1 className="mb-4 font-bold text-[clamp(2.25rem,6vw,4.25rem)] leading-[1.08] tracking-[-0.025em]">
            Everything your <br className="sm:hidden" />
            brand
            <br className="hidden sm:inline" /> needs to{" "}
            <br className="sm:hidden" />
            grow.
          </h1>
          <p className="mx-auto mb-8 max-w-[600px] text-lg text-muted sm:text-xl">
            From the first brand workshop to your site going live, we handle it
            end to end. Here&apos;s what we bring.
          </p>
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
        </div>
      </section>

      {/* ─── Scroll-velocity marquee ─── */}
      <div className="select-none border-border border-y py-6">
        <ScrollVelocity
          baseVelocity={-3}
          className="font-bold text-[clamp(1.5rem,4vw,3rem)] text-foreground/[0.07] tracking-[-0.02em]"
        >
          Brand Strategy · Visual Identity · Web Design · UX/UI · Motion Design
          · Creative Direction · Development ·
        </ScrollVelocity>
      </div>

      {/* ─── Service cards ─── */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-0">
            {services.map((service) => (
              <ServiceCard
                description={service.description}
                icon={service.icon}
                items={service.items}
                key={service.title}
                title={service.title}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process section ─── */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-[980px] px-4 pt-20 pb-20 text-center sm:px-6 sm:pt-28 sm:pb-28">
          <p className="mb-3 font-medium text-accent-text text-sm uppercase tracking-wide">
            How we work
          </p>
          <h2 className="mb-14 font-bold text-3xl leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
            Simple process,
            <br />
            serious results.
          </h2>
          <div className="grid grid-cols-1 gap-10 text-left sm:grid-cols-3">
            {[
              {
                desc: "We learn your business, your audience, and what success looks like. This shapes everything that follows.",
                step: "01",
                title: "Discovery",
              },
              {
                desc: "Strategy turns into design. We explore directions, refine with your input, and build the final deliverables.",
                step: "02",
                title: "Create",
              },
              {
                desc: "Your brand goes live - polished, tested, and ready. We hand over everything and make sure you can run with it.",
                step: "03",
                title: "Launch",
              },
            ].map((p) => (
              <Section key={p.step}>
                <div className="relative border-accent/30 border-l-2 pl-5">
                  <span className="font-semibold text-accent-text text-xs tracking-widest">
                    {p.step}
                  </span>
                  <h3 className="mt-2 mb-2 font-bold text-xl">{p.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
                </div>
              </Section>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── CTA ─── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[980px] px-4 py-20 text-center sm:px-6 sm:py-28">
          <h2 className="mb-4 font-bold text-3xl leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
            Not sure which service you need?
          </h2>
          <p className="mx-auto mb-8 max-w-[500px] text-lg text-muted">
            Book a call and we&apos;ll figure it out together. No commitment, no
            hard sell.
          </p>
          <MagneticButton>
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
              href="/contact"
            >
              Book a call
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
        </div>
      </section>
    </>
  );
}
