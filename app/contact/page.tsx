import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { MagneticButton } from "@/components/magnetic-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  alternates: {
    canonical: "/contact",
  },
  description:
    "Get in touch with Simph Tech. Book a call, send us an email, or fill in a quick form.",
  openGraph: {
    description:
      "Book a call, send us an email, or fill in a quick form. We reply within 24 hours.",
    title: "Contact Simph Tech | Let's Connect",
    url: "/contact",
  },
  title: "Contact",
};

const contactMethods = [
  {
    href: "mailto:info@simphtech.com",
    icon: (
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="24"
        viewBox="0 0 24 24"
        width="24"
      >
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    label: "Email us",
    value: "info@simphtech.com",
  },
  {
    href: "tel:+2349026593939",
    icon: (
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="24"
        viewBox="0 0 24 24"
        width="24"
      >
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
    label: "Call us",
    value: "+234 902 659 3939",
  },
];

const socials = [
  {
    href: "https://instagram.com/simphtechltd",
    icon: (
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="20"
        viewBox="0 0 24 24"
        width="20"
      >
        <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153.509.5.902 1.105 1.153 1.772.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122s-.01 3.056-.06 4.122c-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772c-.5.508-1.105.902-1.772 1.153-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06s-3.056-.01-4.122-.06c-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153A4.904 4.904 0 0 1 2.525 18.55c-.247-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12s.01-3.056.06-4.122c.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5zM18.406 4.155a1.187 1.187 0 1 0 0 2.374 1.187 1.187 0 0 0 0-2.374z" />
      </svg>
    ),
    label: "Instagram",
  },
  {
    href: "https://linkedin.com/company/simphtech",
    icon: (
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="20"
        viewBox="0 0 24 24"
        width="20"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.553V9h3.566v11.452z" />
      </svg>
    ),
    label: "LinkedIn",
  },
  {
    href: "https://twitter.com/simphtech",
    icon: (
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="20"
        viewBox="0 0 24 24"
        width="20"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    label: "X (Twitter)",
  },
  {
    href: "https://facebook.com/simphtech",
    icon: (
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="20"
        viewBox="0 0 24 24"
        width="20"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    label: "Facebook",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44">
        <div className="mx-auto max-w-[980px] px-4 text-center sm:px-6">
          <p className="mb-3 font-medium text-accent-text text-sm uppercase tracking-wide">
            Contact
          </p>
          <h1 className="mb-4 font-bold text-[clamp(2.25rem,6vw,4.25rem)] leading-[1.08] tracking-[-0.025em]">
            Let&apos;s build something
            <br />
            together.
          </h1>
          <p className="mx-auto max-w-[560px] text-lg text-muted sm:text-xl">
            Tell us what you need and we&apos;ll get back to you within 24
            hours. No commitment, no hard sell.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
            {/* Left - contact info */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <Section>
                <div className="space-y-8">
                  {contactMethods.map((method) => (
                    <div className="flex gap-4" key={method.label}>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent-text">
                        {method.icon}
                      </div>
                      <div>
                        <p className="mb-0.5 text-muted-fg text-sm">
                          {method.label}
                        </p>
                        {method.href ? (
                          <a
                            className="font-medium text-foreground transition-colors hover:text-accent-text"
                            href={method.href}
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className="font-medium text-foreground">
                            {method.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Book a call card */}
                <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
                  <h3 className="mb-2 font-bold text-lg">Prefer to talk?</h3>
                  <p className="mb-4 text-muted text-sm leading-relaxed">
                    Skip the form and book a free discovery call. We&apos;ll
                    learn about your project and figure out next steps together.
                  </p>
                  <MagneticButton>
                    <a
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
                      href="https://calendly.com/simphtech"
                      rel="noopener noreferrer"
                      target="_blank"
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
                    </a>
                  </MagneticButton>
                </div>

                {/* Socials */}
                <div className="mt-10">
                  <p className="mb-4 text-muted-fg text-sm">Follow us</p>
                  <div className="flex gap-3">
                    {socials.map((social) => (
                      <a
                        aria-label={social.label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted-fg transition-colors hover:border-accent/40 hover:text-accent-text"
                        href={social.href}
                        key={social.label}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </Section>
            </div>

            {/* Right - form */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <Section>
                <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
                  <h2 className="mb-1 font-bold text-2xl">Send us a message</h2>
                  <p className="mb-8 text-muted text-sm">
                    Fill in the details and we&apos;ll be in touch.
                  </p>
                  <ContactForm />
                </div>
              </Section>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-[980px] px-4 py-20 text-center sm:px-6 sm:py-28">
          <h2 className="mb-4 font-bold text-3xl leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
            Not ready to reach out yet?
          </h2>
          <p className="mx-auto mb-8 max-w-[500px] text-lg text-muted">
            Take a look at some of our recent work. When you&apos;re ready,
            we&apos;re here.
          </p>
          <MagneticButton>
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
              href="/work"
            >
              View our work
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
      </Section>
    </>
  );
}
