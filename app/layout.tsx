import type { Metadata, Viewport } from "next";
import { cacheLife } from "next/cache";
import { Work_Sans, Yanone_Kaffeesatz } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { MotionProvider } from "@/components/motion-provider";

const workSans = Work_Sans({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-work-sans",
});

const yanone = Yanone_Kaffeesatz({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-yanone",
});

// Reading the clock during a prerender is what Cache Components rejects, so the
// copyright year is cached with a daily lifetime instead. It still ships in
// the static HTML, and rolls over on the first revalidation of the new year.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");

  return <>{new Date().getFullYear()}</>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://simphtech.com";

// Social images come from the opengraph-image / twitter-image files in app/.
export const metadata: Metadata = {
  authors: [{ name: "Simph Tech" }],
  creator: "Simph Tech",
  description:
    "Simph Tech is a creative agency that helps ambitious brands communicate clearly through strategic design, creative direction, and digital solutions.",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  icons: { icon: "/favicon.ico" },
  keywords: [
    "creative agency",
    "branding",
    "visual identity",
    "web design",
    "app development",
    "digital solutions",
    "UI/UX design",
    "brand identity",
    "brand strategy",
    "Nigeria",
    "Simph Tech",
  ],
  metadataBase: new URL(siteUrl),
  openGraph: {
    description:
      "Strategic design, creative direction, and digital solutions for ambitious brands.",
    locale: "en_GB",
    siteName: "Simph Tech",
    title:
      "Simph Tech | Creative Agency for Visual Identities & Digital Solutions",
    type: "website",
    url: siteUrl,
  },
  publisher: "Simph Tech",
  robots: {
    follow: true,
    googleBot: {
      follow: true,
      index: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    index: true,
  },
  title: {
    default:
      "Simph Tech | Creative Agency for Visual Identities & Digital Solutions",
    template: "%s | Simph Tech",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@simphtech",
    site: "@simphtech",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@id": "https://simphtech.com/#organization",
  "@type": "Organization",
  address: { "@type": "PostalAddress", addressCountry: "NG" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "info@simphtech.com",
    telephone: "+234-902-659-3939",
  },
  description:
    "Simph Tech is a creative agency that helps ambitious brands communicate clearly through strategic design, creative direction, and digital solutions.",
  foundingDate: "2023",
  logo: "https://simphtech.com/logo-dark.png",
  name: "Simph Tech",
  sameAs: [
    "https://instagram.com/simphtechltd",
    "https://linkedin.com/company/simphtech",
    "https://twitter.com/simphtech",
    "https://facebook.com/simphtech",
  ],
  url: "https://simphtech.com",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  description:
    "Strategic design, creative direction, and digital solutions for ambitious brands.",
  name: "Simph Tech",
  publisher: { "@id": "https://simphtech.com/#organization" },
  url: "https://simphtech.com",
};

export const viewport: Viewport = {
  initialScale: 1,
  themeColor: "#111111",
  width: "device-width",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${workSans.variable} ${yanone.variable} dark`} lang="en">
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        {/* Reveal animations start at opacity 0 and are faded in by Motion.
            Without JavaScript, show that content as-is. */}
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <noscript>
          <style>
            {
              '[style*="opacity:0"]{opacity:1!important;transform:none!important}'
            }
          </style>
        </noscript>
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
          href="#main"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main
            className="flex-1 overflow-x-clip outline-none"
            id="main"
            tabIndex={-1}
          >
            {children}
          </main>
          <Footer year={<CopyrightYear />} />
        </MotionProvider>
      </body>
    </html>
  );
}
