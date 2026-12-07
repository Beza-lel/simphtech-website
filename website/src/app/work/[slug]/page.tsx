import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy, getAllSlugs } from "@/lib/case-studies";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Section } from "@/components/Section";
import { GalleryImage } from "@/components/GalleryImage";
import { CaseStudyHero } from "@/components/motion/CaseStudyHero";
import { ScaleReveal } from "@/components/motion/ScaleReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { GalleryReveal } from "@/components/motion/GalleryReveal";
import { JsonLd } from "@/components/JsonLd";

const coverImages: Record<string, string> = {
  "aristeia-properties": "/images/projects/aristeia-mockup.jpg",
  "urabus-renewable-energies": "/images/projects/urabus-mockup.jpg",
  "arcaza-group": "/images/projects/arcaza-mockup.jpg",
  "mykrogrid-solutions": "/images/projects/mykrogrid-mockup.jpg",
  "enived-air": "/images/projects/enived-air-mockup.webp",
  "bristeg-co": "/images/projects/bristeg-mockup.jpg",
  "illmi-childrens-foundation": "/images/projects/illmi-mockup.webp",
  "goldenmuv-leadership-academy": "/images/projects/goldenmuv-mockup.webp",
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.client} - ${study.headline}`,
    description: study.subheading,
    alternates: { canonical: `/work/${slug}` },
    keywords: [...study.tags, study.industry, study.client, "case study", "Simph Tech"],
    openGraph: {
      title: `${study.client} - ${study.headline}`,
      description: study.subheading,
      type: "article",
      images: [{ url: study.coverImage, width: 1200, height: 630, alt: `${study.client} case study` }],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const currentIndex = caseStudies.findIndex((cs) => cs.slug === slug);
  const prevStudy = currentIndex > 0 ? caseStudies[currentIndex - 1] : null;
  const nextStudy = study.nextSlug
    ? caseStudies.find((cs) => cs.slug === study.nextSlug)
    : null;

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${study.client} - ${study.headline}`,
    description: study.subheading,
    url: `https://simphtech.com/work/${study.slug}`,
    image: `https://simphtech.com${study.coverImage}`,
    datePublished: `${study.year}-01-01`,
    creator: {
      "@type": "Organization",
      name: "Simph Tech",
      url: "https://simphtech.com",
    },
    about: {
      "@type": "Organization",
      name: study.client,
    },
    keywords: study.tags.join(", "),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://simphtech.com" },
      { "@type": "ListItem", position: 2, name: "Work", item: "https://simphtech.com/work" },
      { "@type": "ListItem", position: 3, name: study.client, item: `https://simphtech.com/work/${study.slug}` },
    ],
  };

  return (
    <article>
      <JsonLd data={caseStudyJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {/* Hero */}
      <CaseStudyHero
        client={study.client}
        headline={study.headline}
        subheading={study.subheading}
      />

      {/* Logo reveal / Brand video */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16">
        <ScaleReveal>
          {["aristeia-properties", "mykrogrid-solutions", "enived-air"].includes(study.slug) ? (
            <div className="aspect-video bg-surface rounded-xl flex items-center justify-center border border-border relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mx-auto mb-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z" fill="currentColor" className="text-accent" />
                    </svg>
                  </div>
                  <p className="text-muted-fg text-sm">Brand ad video</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-video bg-surface rounded-xl flex items-center justify-center border border-border relative overflow-hidden max-w-4xl mx-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mx-auto mb-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z" fill="currentColor" className="text-accent" />
                    </svg>
                  </div>
                  <p className="text-muted-fg text-sm">Logo reveal</p>
                </div>
              </div>
            </div>
          )}
        </ScaleReveal>
      </section>

      {/* Cover image */}
      {coverImages[study.slug] && (
        <section className="mx-auto max-w-[1120px] px-4 sm:px-6 mb-16">
          <ScaleReveal delay={0.1}>
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
              <Image
                src={coverImages[study.slug]}
                alt={`${study.client} project`}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1120px"
                quality={90}
              />
            </div>
          </ScaleReveal>
        </section>
      )}

      {/* At-a-glance bar */}
      <Section className="mb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 py-8 px-6 bg-surface rounded-xl border border-border">
            <div>
              <p className="text-xs text-muted-fg uppercase tracking-wider mb-1">Client</p>
              <p className="font-semibold text-sm">{study.client}</p>
            </div>
            <div>
              <p className="text-xs text-muted-fg uppercase tracking-wider mb-1">Industry</p>
              <p className="font-semibold text-sm">{study.industry}</p>
            </div>
            <div>
              <p className="text-xs text-muted-fg uppercase tracking-wider mb-1">Timeline</p>
              <p className="font-semibold text-sm">{study.timeline}</p>
            </div>
            {study.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label}>
                <p className="text-xs text-muted-fg uppercase tracking-wider mb-1">
                  {metric.label}
                </p>
                <p className="font-semibold text-sm">
                  {metric.value}
                  {metric.suffix}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Challenge */}
      <Section className="mb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-widest text-accent-text mb-2">The Challenge</p>
          <h2 className="text-2xl font-bold mb-4">What they needed</h2>
          <p className="text-muted leading-relaxed">{study.challenge}</p>
        </div>
      </Section>

      {/* Approach */}
      <Section className="mb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-widest text-accent-text mb-2">Our Approach</p>
          <h2 className="text-2xl font-bold mb-4">How we tackled it</h2>
          <p className="text-muted leading-relaxed">{study.approach}</p>
        </div>
      </Section>

      {/* Gallery mid-section — editorial masonry */}
      <section className="mb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {(() => {
            const midCount = study.gallery.length > 8 ? 6 : 3;
            const midImages = study.gallery.slice(0, midCount);
            return (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[260px] lg:auto-rows-[280px]">
                {midImages.map((img, i) => {
                  const span = i === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1";
                  return (
                    <GalleryReveal key={img.src} index={i} className={span}>
                      <GalleryImage
                        src={img.src}
                        alt={img.alt}
                        className="h-full"
                        fit={img.fit}
                        bg={img.bg}
                        sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                      />
                    </GalleryReveal>
                  );
                })}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Solution */}
      <Section className="mb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-widest text-accent-text mb-2">The Solution</p>
          <h2 className="text-2xl font-bold mb-4">What we delivered</h2>
          <p className="text-muted leading-relaxed">{study.solution}</p>
        </div>
      </Section>

      {/* Results with animated counters */}
      <Section className="mb-16 py-16 bg-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-widest text-accent-text mb-2 text-center">
            Results
          </p>
          <h2 className="text-2xl font-bold mb-8 text-center">The impact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            {study.metrics.map((metric) => (
              <AnimatedCounter
                key={metric.label}
                value={metric.value}
                label={metric.label}
                suffix={metric.suffix}
              />
            ))}
          </div>
          <p className="text-muted leading-relaxed text-center max-w-2xl mx-auto">
            {study.results}
          </p>
        </div>
      </Section>

      {/* Testimonial */}
      {study.testimonial && (
        <Section className="mb-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <svg
              width="40"
              height="40"
              viewBox="0 0 48 48"
              fill="none"
              className="mx-auto mb-6 text-accent/30"
              aria-hidden="true"
            >
              <path
                d="M14 28c-4 0-6-2-6-6s4-10 10-14l2 3c-4 3-6 6-6 8 2 0 4 2 4 4s-2 5-4 5zm18 0c-4 0-6-2-6-6s4-10 10-14l2 3c-4 3-6 6-6 8 2 0 4 2 4 4s-2 5-4 5z"
                fill="currentColor"
              />
            </svg>
            <blockquote className="text-xl leading-relaxed mb-6">
              &ldquo;{study.testimonial.quote}&rdquo;
            </blockquote>
            <p className="font-semibold">{study.testimonial.name}</p>
            <p className="text-sm text-muted">{study.testimonial.role}</p>
          </div>
        </Section>
      )}

      {/* Brand videos — inline players or placeholder */}
      {study.brandVideos && (
        <section className="mb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              {study.brandVideos.length > 0 ? (
                <div className={`grid gap-4 ${study.brandVideos.length === 1 ? "grid-cols-1 max-w-4xl mx-auto" : "grid-cols-1 md:grid-cols-2"}`}>
                  {study.brandVideos.map((video) => (
                    <div key={video.src} className="rounded-xl overflow-hidden bg-surface aspect-video">
                      <video
                        src={video.src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                        style={video.zoom ? { transform: `scale(${video.zoom})` } : undefined}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="max-w-4xl mx-auto aspect-video bg-surface rounded-xl flex items-center justify-center border border-border">
                  <div className="text-center">
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mx-auto mb-3">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z" fill="currentColor" className="text-accent" />
                      </svg>
                    </div>
                    <p className="text-muted-fg text-sm">Brand video</p>
                  </div>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      {/* Full gallery — remaining images */}
      {study.gallery.length > 3 && (() => {
        const midCount = study.gallery.length > 8 ? 6 : 3;
        const remaining = study.gallery.slice(midCount);
        return (
          <section className="mb-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <FadeIn>
                <h2 className="text-2xl font-bold mb-8">More from this project</h2>
              </FadeIn>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[260px] lg:auto-rows-[280px]">
                {remaining.map((img, i) => (
                  <GalleryReveal key={img.src} index={i}>
                    <GalleryImage
                      src={img.src}
                      alt={img.alt}
                      className="h-full"
                      fit={img.fit}
                      bg={img.bg}
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                  </GalleryReveal>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Services used */}
      <Section className="mb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-semibold mb-3">Services delivered</h3>
          <div className="flex flex-wrap gap-2">
            {study.services.map((service) => (
              <span
                key={service}
                className="text-xs bg-accent/10 border border-accent/20 px-3 py-1.5 rounded-full text-accent-text"
              >
                {service}
              </span>
            ))}
          </div>
          {study.website && (
            <p className="mt-4 text-sm text-muted">
              Visit:{" "}
              <a
                href={study.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {study.website}
              </a>
            </p>
          )}
        </div>
      </Section>

      {/* Case study navigation + CTA */}
      <section className="py-16 bg-surface border-t border-border">
        <FadeIn>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            {nextStudy ? (
              <div>
                <p className="text-xs text-muted-fg uppercase tracking-wider mb-1">
                  Next case study
                </p>
                <Link
                  href={`/work/${nextStudy.slug}`}
                  className="text-xl font-bold hover:text-accent transition-colors"
                >
                  {nextStudy.client} &rarr;
                </Link>
              </div>
            ) : (
              <div />
            )}
            <div className="flex items-center gap-3">
              {prevStudy && (
                <Link
                  href={`/work/${prevStudy.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-accent/40 text-sm font-medium rounded-full transition-colors hover:text-accent-text"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M13 8H3m0 0l4-4M3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Previous
                </Link>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-full transition-colors"
              >
                Start your project
              </Link>
            </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </article>
  );
}
