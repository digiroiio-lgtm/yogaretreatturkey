import type { MetadataRoute } from "next";
import { retreats } from "@/lib/data/retreats";
import { siteConfig } from "@/lib/site";
import { CITIES, CATEGORIES, RETREAT_TYPES } from "@/lib/constants";
import { blogPosts } from "@/lib/data/blog";
import { guides } from "@/lib/data/guides";
import { cityHasRetreats, getComboRetreats } from "@/lib/retreats";

type Entry = MetadataRoute.Sitemap[number];

const lastMod = (date?: string) => new Date(date ?? siteConfig.contentUpdatedAt);
const entry = (
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"],
  date?: string
): Entry => ({
  url: `${siteConfig.url}${path}`,
  lastModified: lastMod(date),
  changeFrequency,
  priority
});

export default function sitemap(): MetadataRoute.Sitemap {
  // Placeholder legal pages, /match and /contact are noindex and intentionally omitted.
  const staticPages: [string, number, Entry["changeFrequency"]][] = [
    ["", 1, "weekly"],
    ["/retreats", 0.9, "weekly"],
    ["/yoga-retreats", 0.8, "monthly"],
    ["/yoga-retreats/turkey", 0.9, "weekly"],
    ["/blog", 0.7, "weekly"],
    ["/guides", 0.7, "monthly"],
    ["/hosts", 0.5, "yearly"],
    ["/about", 0.5, "yearly"]
  ];

  const indexableCities = CITIES.filter((c) => cityHasRetreats(c.slug));

  return [
    ...staticPages.map(([path, priority, freq]) => entry(path, priority, freq)),
    ...retreats.map((r) => entry(`/retreats/${r.slug}`, 0.7, "weekly")),
    ...indexableCities.map((c) => entry(`/yoga-retreats/turkey/${c.slug}`, 0.8, "weekly")),
    ...CATEGORIES.map((c) => entry(`/yoga-retreats/turkey/${c.slug}`, 0.8, "weekly")),
    ...indexableCities.flatMap((city) =>
      RETREAT_TYPES.filter((t) => getComboRetreats(city.slug, t.slug).length > 0).map((t) =>
        entry(`/yoga-retreats/turkey/${city.slug}/${t.slug}`, 0.6, "monthly")
      )
    ),
    ...blogPosts.map((p) => entry(`/blog/${p.slug}`, 0.7, "monthly", p.updatedAt ?? p.publishedAt)),
    ...guides.map((g) => entry(`/guides/${g.slug}`, 0.7, "monthly", g.updatedAt ?? g.publishedAt))
  ];
}
