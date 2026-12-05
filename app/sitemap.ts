import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { POSTS } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

// Update when page content changes materially, so lastModified stays meaningful.
const SITE_UPDATED = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly", lastModified = SITE_UPDATED) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9, "monthly"),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, s.group === "dme" ? 0.9 : 0.8, "monthly")),
    page("/about", 0.7, "monthly"),
    page("/why-choose-us", 0.6, "monthly"),
    page("/how-we-work", 0.6, "monthly"),
    page("/hipaa-compliance", 0.6, "monthly"),
    page("/faq", 0.6, "monthly"),
    page("/contact", 0.7, "yearly"),
    page("/blog", 0.7, "weekly"),
    ...POSTS.map((p) => page(`/blog/${p.slug}`, 0.6, "monthly", p.updated)),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
    page("/cookies", 0.2, "yearly"),
  ];
}
