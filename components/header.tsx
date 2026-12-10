"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleMenu = useCallback(() => setMobileOpen((open) => !open), []);
  const closeMenu = useCallback(() => setMobileOpen(false), []);

  return (
    <header className="sticky top-0 z-50 border-border border-b bg-nav/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          aria-label="Simph Tech home"
          className="flex items-center gap-2"
          href="/"
        >
          <Image
            alt="Simph Tech"
            className="h-10 w-auto"
            height={48}
            priority
            src="/images/logos/simphtech-logo-white.png"
            width={120}
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              className="text-muted text-sm transition-colors hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
            href="/contact"
          >
            Book a call
            <svg
              aria-hidden="true"
              fill="none"
              height="16"
              viewBox="0 0 16 16"
              width="16"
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
        </div>

        <button
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="p-2 text-foreground md:hidden"
          onClick={toggleMenu}
          type="button"
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
          >
            {mobileOpen ? (
              <path
                d="M6 6l12 12M6 18L18 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            animate={{ height: "auto", opacity: 1 }}
            aria-label="Mobile"
            className="overflow-hidden border-border border-t bg-nav md:hidden"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
          >
            <div className="space-y-4 px-4 py-6">
              {navItems.map((item) => (
                <Link
                  className="block text-foreground text-lg"
                  href={item.href}
                  key={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
                href="/contact"
                onClick={closeMenu}
              >
                Book a call
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
