import type { MetadataRoute } from "next";
import { guidePath, guides } from "@/lib/guides";
import { site } from "@/lib/site";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; updated: string };

const pages: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", updated: site.updated },
  { path: "/docs", priority: 0.8, changeFrequency: "weekly", updated: site.updated },
  { path: "/guides", priority: 0.8, changeFrequency: "weekly", updated: site.updated },
  ...guides.map((g) => ({ path: guidePath(g.slug), priority: 0.7, changeFrequency: "monthly" as const, updated: g.updated })),
  { path: "/alternatives", priority: 0.7, changeFrequency: "monthly", updated: site.updated },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly", updated: site.updated },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: new URL(p.path, site.url).toString(),
    lastModified: new Date(p.updated),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
