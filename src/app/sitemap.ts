import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { publishedProperties } from "@/data/properties";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/portfolio", "/hospitality", "/real-estate", "/development", "/leadership", "/careers", "/careers/apply", "/partner", "/contact", "/privacy", "/terms", "/accessibility"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...publishedProperties.map((p) => ({ url: `${site.url}/portfolio/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
