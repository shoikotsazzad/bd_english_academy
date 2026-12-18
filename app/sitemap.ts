import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { pages } from "@/data/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...Object.values(pages).map((p) => ({ url: new URL(p.path, site.url).toString(), changeFrequency: "monthly" as const, priority: p.path === "/" ? 1 : 0.7 })),
  ];
}
