"use client";

import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useCallback, useRef, useState } from "react";

const services = [
  "Brand Identity",
  "Website Design",
  "Web Development",
  "UI/UX Design",
  "Motion Design",
  "Training",
  "Other",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  const toggleService = useCallback((service: string) => {
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      setSending(true);
      setError(null);
      try {
        const res = await fetch("/api/contact", {
          body: JSON.stringify({
            acceptPrivacy: data.get("consent") === "on",
            budget: data.get("budget") || undefined,
            companyName: data.get("company") || undefined,
            email: data.get("email"),
            fullName: data.get("name"),
            projectDetails: data.get("message"),
            service: selected.length > 0 ? selected.join(", ") : undefined,
          }),
          headers: { "Content-Type": "application/json" },
          method: "POST",
        });
        if (!res.ok) {
          throw new Error("Request failed");
        }
        setSubmitted(true);
      } catch {
        setError(
          "Something went wrong sending your message. Please try again or email info@simphtech.com."
        );
      } finally {
        setSending(false);
      }
    },
    [selected]
  );

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          className="py-12 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          key="success"
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <motion.div
            animate={{ scale: 1 }}
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10"
            initial={{ scale: 0 }}
            transition={{
              damping: 15,
              delay: 0.1,
              stiffness: 200,
              type: "spring",
            }}
          >
            <svg
              aria-hidden="true"
              className="text-accent-text"
              fill="none"
              height="28"
              viewBox="0 0 24 24"
              width="28"
            >
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </motion.div>
          <h3 className="mb-2 font-bold text-2xl">Message sent</h3>
          <p className="mx-auto max-w-xs text-muted">
            We&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>
      ) : (
        <motion.form
          animate={{ opacity: 1 }}
          className="space-y-6"
          exit={{ opacity: 0, scale: 0.98 }}
          initial={{ opacity: 0 }}
          key="form"
          onSubmit={handleSubmit}
          ref={formRef}
          transition={{ duration: 0.3 }}
        >
          {/* Name + Email row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium text-sm" htmlFor="name">
                Name
              </label>
              <input
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all placeholder:text-muted-fg focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40"
                id="name"
                name="name"
                placeholder="Jane Doe"
                required
                type="text"
              />
            </div>
            <div>
              <label className="mb-2 block font-medium text-sm" htmlFor="email">
                Email
              </label>
              <input
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all placeholder:text-muted-fg focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40"
                id="email"
                name="email"
                placeholder="jane@company.com"
                required
                type="email"
              />
            </div>
          </div>

          {/* Company (optional) */}
          <div>
            <label className="mb-2 block font-medium text-sm" htmlFor="company">
              Company{" "}
              <span className="font-normal text-muted-fg">(optional)</span>
            </label>
            <input
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all placeholder:text-muted-fg focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40"
              id="company"
              name="company"
              placeholder="Your company name"
              type="text"
            />
          </div>

          {/* Services */}
          <div>
            <p className="mb-3 font-medium text-sm">
              What do you need help with?
            </p>
            <div className="flex flex-wrap gap-2">
              {services.map((service) => (
                <ServiceChip
                  key={service}
                  onToggle={toggleService}
                  selected={selected.includes(service)}
                  service={service}
                />
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="mb-2 block font-medium text-sm" htmlFor="message">
              Tell us about your project
            </label>
            <textarea
              className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all placeholder:text-muted-fg focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40"
              id="message"
              name="message"
              placeholder="What are you looking for? The more you share, the better we can help."
              required
              rows={4}
            />
          </div>

          {/* Budget */}
          <div>
            <label className="mb-2 block font-medium text-sm" htmlFor="budget">
              Budget range{" "}
              <span className="font-normal text-muted-fg">(optional)</span>
            </label>
            <select
              className="w-full appearance-none rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40"
              id="budget"
              name="budget"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%238d8d8d' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                backgroundPosition: "right 16px center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <option value="">Prefer not to say</option>
              <option value="Under $5,000">Under $5,000</option>
              <option value="$5,000 - $15,000">$5,000 - $15,000</option>
              <option value="$15,000 - $50,000">$15,000 - $50,000</option>
              <option value="$50,000+">$50,000+</option>
            </select>
          </div>

          {/* Consent: /api/contact rejects submissions without it */}
          <div className="flex items-start gap-3">
            <input
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-accent"
              id="consent"
              name="consent"
              required
              type="checkbox"
            />
            <label className="text-muted text-sm" htmlFor="consent">
              I agree to Simph Tech storing the details in this form so the team
              can reply to my enquiry.
            </label>
          </div>

          {/* Submit */}
          <button
            className="w-full cursor-pointer rounded-full bg-accent px-6 py-3.5 font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-60"
            disabled={sending}
            type="submit"
          >
            {sending ? "Sending…" : "Send message"}
          </button>

          {error ? (
            <p className="text-center text-red-400 text-sm" role="alert">
              {error}
            </p>
          ) : null}

          <p className="text-center text-muted-fg text-xs">
            We reply within 24 hours. No spam, no hard sell.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function ServiceChip({
  service,
  selected,
  onToggle,
}: {
  service: string;
  selected: boolean;
  onToggle: (service: string) => void;
}) {
  const handleClick = useCallback(() => onToggle(service), [onToggle, service]);
  return (
    <button
      aria-pressed={selected}
      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
        selected
          ? "border-accent bg-accent text-white"
          : "border-border bg-background hover:border-accent/40 hover:text-accent-text"
      }`}
      onClick={handleClick}
      type="button"
    >
      {service}
    </button>
  );
}
