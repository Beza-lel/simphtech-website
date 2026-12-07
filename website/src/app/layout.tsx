import type { Metadata } from "next";
import { Work_Sans, Yanone_Kaffeesatz } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const yanone = Yanone_Kaffeesatz({
  variable: "--font-yanone",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Simph Tech | Creative Agency for Visual Identities & Digital Solutions",
    template: "%s | Simph Tech",
  },
  description:
    "Simph Tech is a creative agency that helps ambitious brands communicate clearly through strategic design, creative direction, and digital solutions.",
  metadataBase: new URL("https://simphtech.com"),
  keywords: [
    "creative agency",
    "brand identity",
    "visual identity",
    "web design",
    "web development",
    "UI/UX design",
    "brand strategy",
    "digital solutions",
    "Nigeria",
    "Simph Tech",
  ],
  authors: [{ name: "Simph Tech", url: "https://simphtech.com" }],
  creator: "Simph Tech",
  publisher: "Simph Tech",
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Simph Tech",
    title: "Simph Tech | Creative Agency for Visual Identities & Digital Solutions",
    description:
      "Strategic design, creative direction, and digital solutions for ambitious brands.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Simph Tech - Creative Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@simphtech",
    creator: "@simphtech",
  },
  icons: { icon: "/favicon.ico" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Simph Tech",
  url: "https://simphtech.com",
  logo: "https://simphtech.com/logo.png",
  description:
    "Simph Tech is a creative agency that helps ambitious brands communicate clearly through strategic design, creative direction, and digital solutions.",
  foundingDate: "2023",
  address: {
    "@type": "PostalAddress",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+234-902-659-3939",
    contactType: "customer service",
    email: "info@simphtech.com",
  },
  sameAs: [
    "https://instagram.com/simphtechltd",
    "https://linkedin.com/company/simphtech",
    "https://twitter.com/simphtech",
    "https://facebook.com/simphtech",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Simph Tech",
  url: "https://simphtech.com",
  description:
    "Strategic design, creative direction, and digital solutions for ambitious brands.",
  publisher: { "@id": "https://simphtech.com/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://simphtech.com/work?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${workSans.variable} ${yanone.variable} dark`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
