import type { MetadataRoute } from "next";

// AI answer engines are allowed explicitly. /_next/ stays crawlable on purpose:
// Google needs the CSS and JS there to render pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { allow: "/", disallow: ["/api/"], userAgent: "*" },
      { allow: "/", userAgent: "GPTBot" },
      { allow: "/", userAgent: "ChatGPT-User" },
      { allow: "/", userAgent: "Google-Extended" },
      { allow: "/", userAgent: "Anthropic-AI" },
      { allow: "/", userAgent: "ClaudeBot" },
      { allow: "/", userAgent: "PerplexityBot" },
      { allow: "/", userAgent: "Bytespider" },
    ],
    sitemap: "https://simphtech.com/sitemap.xml",
  };
}
