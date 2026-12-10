import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedCounter } from "@/components/animated-counter";
import { GalleryImage } from "@/components/gallery-image";
import { JsonLd } from "@/components/json-ld";
import { CaseStudyHero } from "@/components/motion/case-study-hero";
import { FadeIn } from "@/components/motion/fade-in";
import { GalleryReveal } from "@/components/motion/gallery-reveal";
import { ScaleReveal } from "@/components/motion/scale-reveal";
import { Section } from "@/components/section";
import { caseStudies, getAllSlugs, getCaseStudy } from "@/lib/case-studies";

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
  if (!study) {
    return {};
  }
  return {
    alternates: { canonical: `/work/${slug}` },
    description: study.subheading,
    keywords: [
      ...study.tags,
      study.industry,
      study.client,
      "case study",
      "Simph Tech",
    ],
    openGraph: {
      description: study.subheading,
      images: [{ alt: `${study.client} case study`, url: study.coverImage }],
      title: `${study.client} - ${study.headline}`,
      type: "article",
      url: `/work/${slug}`,
    },
    title: `${study.client} - ${study.headline}`,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    notFound();
  }

  const currentIndex = caseStudies.findIndex((cs) => cs.slug === slug);
  const prevStudy = currentIndex > 0 ? caseStudies[currentIndex - 1] : null;
  const nextStudy = study.nextSlug
    ? caseStudies.find((cs) => cs.slug === study.nextSlug)
    : null;

  const studyUrl = `https://simphtech.com/work/${study.slug}`;
  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    about: { "@type": "Organization", name: study.client },
    creator: {
      "@type": "Organization",
      name: "Simph Tech",
      url: "https://simphtech.com",
    },
    datePublished: `${study.year}-01-01`,
    description: study.subheading,
    image: `https://simphtech.com${study.coverImage}`,
    keywords: study.tags.join(", "),
    name: `${study.client} - ${study.headline}`,
    url: studyUrl,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        item: "https://simphtech.com",
        name: "Home",
        position: 1,
      },
      {
        "@type": "ListItem",
        item: "https://simphtech.com/work",
        name: "Work",
        position: 2,
      },
      { "@type": "ListItem", item: studyUrl, name: study.client, position: 3 },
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
      <section className="mx-auto mb-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScaleReveal>
          {[
            "aristeia-properties",
            "mykrogrid-solutions",
            "enived-air",
          ].includes(study.slug) ? (
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-border bg-surface">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <svg
                      aria-hidden="true"
                      fill="none"
                      height="24"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path
                        className="text-accent"
                        d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <p className="text-muted-fg text-sm">Brand ad video</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative mx-auto flex aspect-video max-w-4xl items-center justify-center overflow-hidden rounded-xl border border-border bg-surface">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <svg
                      aria-hidden="true"
                      fill="none"
                      height="20"
                      viewBox="0 0 24 24"
                      width="20"
                    >
                      <path
                        className="text-accent"
                        d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z"
                        fill="currentColor"
                      />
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
      {study.coverImage ? (
        <section className="mx-auto mb-16 max-w-[1120px] px-4 sm:px-6">
          <ScaleReveal delay={0.1}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                alt={`${study.client} project`}
                className="object-cover"
                fill
                quality={90}
                sizes="(max-width: 1200px) 100vw, 1120px"
                src={study.coverImage}
              />
            </div>
          </ScaleReveal>
        </section>
      ) : null}

      {/* At-a-glance bar */}
      <Section className="mb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 rounded-xl border border-border bg-surface px-6 py-8 sm:grid-cols-3 lg:grid-cols-6">
            <div>
              <p className="mb-1 text-muted-fg text-xs uppercase tracking-wider">
                Client
              </p>
              <p className="font-semibold text-sm">{study.client}</p>
            </div>
            <div>
              <p className="mb-1 text-muted-fg text-xs uppercase tracking-wider">
                Industry
              </p>
              <p className="font-semibold text-sm">{study.industry}</p>
            </div>
            <div>
              <p className="mb-1 text-muted-fg text-xs uppercase tracking-wider">
                Timeline
              </p>
              <p className="font-semibold text-sm">{study.timeline}</p>
            </div>
            {study.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label}>
                <p className="mb-1 text-muted-fg text-xs uppercase tracking-wider">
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
          <p className="mb-2 text-accent-text text-xs uppercase tracking-widest">
            The Challenge
          </p>
          <h2 className="mb-4 font-bold text-2xl">What they needed</h2>
          <p className="text-muted leading-relaxed">{study.challenge}</p>
        </div>
      </Section>

      {/* Approach */}
      <Section className="mb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="mb-2 text-accent-text text-xs uppercase tracking-widest">
            Our Approach
          </p>
          <h2 className="mb-4 font-bold text-2xl">How we tackled it</h2>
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
              <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-4 lg:auto-rows-[280px] lg:grid-cols-3">
                {midImages.map((img, i) => {
                  const span =
                    i === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1";
                  return (
                    <GalleryReveal className={span} index={i} key={img.src}>
                      <GalleryImage
                        alt={img.alt}
                        bg={img.bg}
                        className="h-full"
                        fit={img.fit}
                        sizes={
                          i === 0
                            ? "(max-width: 1024px) 100vw, 66vw"
                            : "(max-width: 768px) 50vw, 33vw"
                        }
                        src={img.src}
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
          <p className="mb-2 text-accent-text text-xs uppercase tracking-widest">
            The Solution
          </p>
          <h2 className="mb-4 font-bold text-2xl">What we delivered</h2>
          <p className="text-muted leading-relaxed">{study.solution}</p>
        </div>
      </Section>

      {/* Results with animated counters */}
      <Section className="mb-16 bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="mb-2 text-center text-accent-text text-xs uppercase tracking-widest">
            Results
          </p>
          <h2 className="mb-8 text-center font-bold text-2xl">The impact</h2>
          <div className="mb-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {study.metrics.map((metric) => (
              <AnimatedCounter
                key={metric.label}
                label={metric.label}
                suffix={metric.suffix}
                value={metric.value}
              />
            ))}
          </div>
          <p className="mx-auto max-w-2xl text-center text-muted leading-relaxed">
            {study.results}
          </p>
        </div>
      </Section>

      {/* Testimonial */}
      {study.testimonial ? (
        <Section className="mb-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <svg
              aria-hidden="true"
              className="mx-auto mb-6 text-accent/30"
              fill="none"
              height="40"
              viewBox="0 0 48 48"
              width="40"
            >
              <path
                d="M14 28c-4 0-6-2-6-6s4-10 10-14l2 3c-4 3-6 6-6 8 2 0 4 2 4 4s-2 5-4 5zm18 0c-4 0-6-2-6-6s4-10 10-14l2 3c-4 3-6 6-6 8 2 0 4 2 4 4s-2 5-4 5z"
                fill="currentColor"
              />
            </svg>
            <blockquote className="mb-6 text-xl leading-relaxed">
              &ldquo;{study.testimonial.quote}&rdquo;
            </blockquote>
            <p className="font-semibold">{study.testimonial.name}</p>
            <p className="text-muted text-sm">{study.testimonial.role}</p>
          </div>
        </Section>
      ) : null}

      {/* Brand videos — inline players or placeholder */}
      {study.brandVideos ? (
        <section className="mb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              {study.brandVideos.length > 0 ? (
                <div
                  className={`grid gap-4 ${study.brandVideos.length === 1 ? "mx-auto max-w-4xl grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}
                >
                  {study.brandVideos.map((video) => (
                    <div
                      className="aspect-video overflow-hidden rounded-xl bg-surface"
                      key={video.src}
                    >
                      <video
                        autoPlay
                        className="h-full w-full object-cover"
                        loop
                        muted
                        playsInline
                        src={video.src}
                        style={
                          video.zoom
                            ? { transform: `scale(${video.zoom})` }
                            : undefined
                        }
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mx-auto flex aspect-video max-w-4xl items-center justify-center rounded-xl border border-border bg-surface">
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                      <svg
                        aria-hidden="true"
                        fill="none"
                        height="20"
                        viewBox="0 0 24 24"
                        width="20"
                      >
                        <path
                          className="text-accent"
                          d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    <p className="text-muted-fg text-sm">Brand video</p>
                  </div>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      ) : null}

      {/* Full gallery — remaining images */}
      {study.gallery.length > 3 &&
        (() => {
          const midCount = study.gallery.length > 8 ? 6 : 3;
          const remaining = study.gallery.slice(midCount);
          return (
            <section className="mb-16">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeIn>
                  <h2 className="mb-8 font-bold text-2xl">
                    More from this project
                  </h2>
                </FadeIn>
                <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-4 lg:auto-rows-[280px] lg:grid-cols-3">
                  {remaining.map((img, i) => (
                    <GalleryReveal index={i} key={img.src}>
                      <GalleryImage
                        alt={img.alt}
                        bg={img.bg}
                        className="h-full"
                        fit={img.fit}
                        sizes="(max-width: 768px) 50vw, 33vw"
                        src={img.src}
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
          <h3 className="mb-3 font-semibold text-sm">Services delivered</h3>
          <div className="flex flex-wrap gap-2">
            {study.services.map((service) => (
              <span
                className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-accent-text text-xs"
                key={service}
              >
                {service}
              </span>
            ))}
          </div>
          {study.website ? (
            <p className="mt-4 text-muted text-sm">
              Visit:{" "}
              <a
                className="text-accent hover:underline"
                href={study.website}
                rel="noopener noreferrer"
                target="_blank"
              >
                {study.website}
              </a>
            </p>
          ) : null}
        </div>
      </Section>

      {/* Case study navigation + CTA */}
      <section className="border-border border-t bg-surface py-16">
        <FadeIn>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
              {nextStudy ? (
                <div>
                  <p className="mb-1 text-muted-fg text-xs uppercase tracking-wider">
                    Next case study
                  </p>
                  <Link
                    className="font-bold text-xl transition-colors hover:text-accent"
                    href={`/work/${nextStudy.slug}`}
                  >
                    {nextStudy.client} &rarr;
                  </Link>
                </div>
              ) : (
                <div />
              )}
              <div className="flex items-center gap-3">
                {prevStudy ? (
                  <Link
                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium text-sm transition-colors hover:border-accent/40 hover:text-accent-text"
                    href={`/work/${prevStudy.slug}`}
                  >
                    <svg
                      aria-hidden="true"
                      fill="none"
                      height="14"
                      viewBox="0 0 16 16"
                      width="14"
                    >
                      <path
                        d="M13 8H3m0 0l4-4M3 8l4 4"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                      />
                    </svg>
                    Previous
                  </Link>
                ) : null}
                <Link
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
                  href="/contact"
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
