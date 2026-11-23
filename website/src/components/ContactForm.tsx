"use client";

import { useState, useRef, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
  const [selected, setSelected] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  function toggleService(service: string) {
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="py-12 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 15 }}
            className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-5"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-accent-text" aria-hidden="true">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
          <h3 className="text-2xl font-bold mb-2">Message sent</h3>
          <p className="text-muted max-w-xs mx-auto">
            We&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Name + Email row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/60 transition-all"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/60 transition-all"
                placeholder="jane@company.com"
              />
            </div>
          </div>

          {/* Company (optional) */}
          <div>
            <label htmlFor="company" className="block text-sm font-medium mb-2">
              Company <span className="text-muted-fg font-normal">(optional)</span>
            </label>
            <input
              type="text"
              id="company"
              name="company"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/60 transition-all"
              placeholder="Your company name"
            />
          </div>

          {/* Services */}
          <div>
            <p className="text-sm font-medium mb-3">What do you need help with?</p>
            <div className="flex flex-wrap gap-2">
              {services.map((service) => {
                const isSelected = selected.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => toggleService(service)}
                    className={`text-sm px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-accent text-white border-accent"
                        : "bg-background border-border hover:border-accent/40 hover:text-accent-text"
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Tell us about your project
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/60 transition-all resize-y"
              placeholder="What are you looking for? The more you share, the better we can help."
            />
          </div>

          {/* Budget */}
          <div>
            <label htmlFor="budget" className="block text-sm font-medium mb-2">
              Budget range <span className="text-muted-fg font-normal">(optional)</span>
            </label>
            <select
              id="budget"
              name="budget"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/60 transition-all appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%238d8d8d' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 16px center",
              }}
            >
              <option value="">Prefer not to say</option>
              <option value="under-5k">Under $5,000</option>
              <option value="5k-15k">$5,000 - $15,000</option>
              <option value="15k-50k">$15,000 - $50,000</option>
              <option value="50k-plus">$50,000+</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full px-6 py-3.5 bg-accent hover:bg-accent-hover text-white font-medium rounded-full transition-colors cursor-pointer"
          >
            Send message
          </button>

          <p className="text-xs text-muted-fg text-center">
            We reply within 24 hours. No spam, no hard sell.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
