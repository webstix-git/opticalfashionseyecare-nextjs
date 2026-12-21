import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/schema";
import { seo, shareImage } from "@/lib/seo";

// Bump when page content changes so search engines re-crawl.
const lastModified = new Date("2026-12-21");

const pages: { page: Exclude<keyof typeof seo, "notFound">; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { page: "home", changeFrequency: "weekly", priority: 1 },
  { page: "eyeCare", changeFrequency: "monthly", priority: 0.9 },
  { page: "eyewear", changeFrequency: "monthly", priority: 0.9 },
  { page: "contact", changeFrequency: "monthly", priority: 0.9 },
  { page: "about", changeFrequency: "monthly", priority: 0.8 },
  { page: "faq", changeFrequency: "monthly", priority: 0.7 },
  { page: "serviceIndex", changeFrequency: "monthly", priority: 0.6 },
  { page: "sitemap", changeFrequency: "yearly", priority: 0.3 },
  { page: "privacy", changeFrequency: "yearly", priority: 0.2 },
  { page: "aiPolicy", changeFrequency: "yearly", priority: 0.2 },
  { page: "accessibility", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ page, changeFrequency, priority }) => ({
    url: absoluteUrl(seo[page].path),
    lastModified,
    changeFrequency,
    priority,
    ...(page === "home" && { images: [absoluteUrl(shareImage.url)] }),
  }));
}
