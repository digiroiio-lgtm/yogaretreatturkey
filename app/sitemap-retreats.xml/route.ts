import { buildSitemapXml, xmlResponse } from "@/lib/sitemap-helpers";
import { siteConfig } from "@/lib/site";
import { retreats } from "@/lib/data/retreats";

// Only retreats imported from BookYogaRetreats are listed; placeholders are noindex.
// lastmod = the date the listing was last checked against the partner site.

export function GET() {
  const xml = buildSitemapXml(
    retreats.filter((retreat) => retreat.source).map((retreat) => ({
      url: `${siteConfig.url}/retreats/${retreat.slug}`,
      lastModified: retreat.source?.lastChecked,
      changeFrequency: "monthly" as const,
      priority: 0.7
    }))
  );

  return xmlResponse(xml);
}
