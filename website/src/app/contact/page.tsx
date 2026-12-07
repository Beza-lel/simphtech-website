import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Simph Tech. Book a call, send us an email, or fill in a quick form.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Simph Tech",
    description: "Get in touch with Simph Tech. Book a call, send us an email, or fill in a quick form.",
  },
};

const contactMethods = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    label: "Email us",
    value: "info@simphtech.com",
    href: "mailto:info@simphtech.com",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
    label: "Call us",
    value: "+234 902 659 3939",
    href: "tel:+2349026593939",
  },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com/simphtechltd",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153.509.5.902 1.105 1.153 1.772.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122s-.01 3.056-.06 4.122c-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772c-.5.508-1.105.902-1.772 1.153-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06s-3.056-.01-4.122-.06c-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153A4.904 4.904 0 0 1 2.525 18.55c-.247-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12s.01-3.056.06-4.122c.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5zM18.406 4.155a1.187 1.187 0 1 0 0 2.374 1.187 1.187 0 0 0 0-2.374z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/simphtech",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.553V9h3.566v11.452z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com/simphtech",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com/simphtech",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-20">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center">
          <p className="text-accent-text text-sm font-medium mb-3 tracking-wide uppercase">
            Contact
          </p>
          <h1 className="text-[clamp(2.25rem,6vw,4.25rem)] font-bold tracking-[-0.025em] leading-[1.08] mb-4">
            Let&apos;s build something
            <br />
            together.
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-[560px] mx-auto">
            Tell us what you need and we&apos;ll get back to you within 24 hours. No commitment, no hard sell.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left - contact info */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <Section>
                <div className="space-y-8">
                  {contactMethods.map((method) => (
                    <div key={method.label} className="flex gap-4">
                      <div className="shrink-0 w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center text-accent-text">
                        {method.icon}
                      </div>
                      <div>
                        <p className="text-sm text-muted-fg mb-0.5">{method.label}</p>
                        {method.href ? (
                          <a
                            href={method.href}
                            className="text-foreground font-medium hover:text-accent-text transition-colors"
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className="text-foreground font-medium">{method.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Book a call card */}
                <div className="mt-10 p-6 bg-surface border border-border rounded-2xl">
                  <h3 className="font-bold text-lg mb-2">Prefer to talk?</h3>
                  <p className="text-sm text-muted mb-4 leading-relaxed">
                    Skip the form and book a free discovery call. We&apos;ll learn about your project and figure out next steps together.
                  </p>
                  <MagneticButton>
                    <a
                      href="https://calendly.com/simphtech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-full transition-colors"
                    >
                      Book a call
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </MagneticButton>
                </div>

                {/* Socials */}
                <div className="mt-10">
                  <p className="text-sm text-muted-fg mb-4">Follow us</p>
                  <div className="flex gap-3">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center text-muted-fg hover:text-accent-text hover:border-accent/40 transition-colors"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </Section>
            </div>

            {/* Right - form */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <Section>
                <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 lg:p-10">
                  <h2 className="text-2xl font-bold mb-1">Send us a message</h2>
                  <p className="text-sm text-muted mb-8">Fill in the details and we&apos;ll be in touch.</p>
                  <ContactForm />
                </div>
              </Section>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6 text-center py-20 sm:py-28">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-tight mb-4">
            Not ready to reach out yet?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-[500px] mx-auto">
            Take a look at some of our recent work. When you&apos;re ready, we&apos;re here.
          </p>
          <MagneticButton>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-7 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-full transition-colors"
            >
              View our work
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </MagneticButton>
        </div>
      </Section>
    </>
  );
}
