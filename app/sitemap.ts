import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://simphtech.com";

  const caseStudyRoutes = getAllSlugs().map((slug) => ({
    changeFrequency: "monthly" as const,
    priority: 0.8,
    url: `${base}/work/${slug}`,
  }));

  return [
    {
      changeFrequency: "weekly",
      priority: 1,
      url: base,
    },
    {
      changeFrequency: "weekly",
      priority: 0.9,
      url: `${base}/work`,
    },
    {
      changeFrequency: "monthly",
      priority: 0.8,
      url: `${base}/services`,
    },
    {
      changeFrequency: "monthly",
      priority: 0.7,
      url: `${base}/contact`,
    },
    ...caseStudyRoutes,
  ];
}
