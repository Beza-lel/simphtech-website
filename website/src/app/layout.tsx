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
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Simph Tech",
    title: "Simph Tech | Creative Agency for Visual Identities & Digital Solutions",
    description:
      "Strategic design, creative direction, and digital solutions for ambitious brands.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@simphtech",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${workSans.variable} ${yanone.variable} dark`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1 overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
