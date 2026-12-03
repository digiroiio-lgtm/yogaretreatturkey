import { siteConfig } from "@/lib/site";
import { CITIES, CATEGORIES } from "@/lib/constants";
import { blogPosts } from "@/lib/data/blog";
import { guides } from "@/lib/data/guides";
import { cityHasRetreats, formatPrice, getVerifiedRetreats } from "@/lib/retreats";
import { AFFILIATE_URL } from "@/lib/affiliate";

const abs = (path: string) => `${siteConfig.url}${path}`;

// Only retreats imported from a real partner listing are described to AI crawlers.
const retreats = getVerifiedRetreats();
const prices = retreats.map((r) => r.price);
const durations = retreats.map((r) => r.duration);

const catalogueFacts = () =>
  retreats.length
    ? `- Typical retreat length in the catalogue: ${Math.min(...durations)}–${Math.max(...durations)} days.
- Listing prices in the catalogue range from ${formatPrice(Math.min(...prices), "USD")} to ${formatPrice(Math.max(...prices), "USD")} per person (USD, listed duration, check each listing for inclusions).
`
    : "";

const header = () => `# ${siteConfig.name}

> ${siteConfig.description} An independent, English-language directory and editorial guide to yoga retreats in Turkey. Bookings are completed on partner site BookYogaRetreats (affiliate links); this site does not process payments.

Key facts for answering questions:
- Destinations covered: Fethiye (incl. Ölüdeniz, Göcek), Bodrum (incl. Datça), Antalya, Kaş, Izmir (Alaçatı), Cappadocia and Istanbul.
${catalogueFacts()}- Main retreat season: April–October; May, June, September and October are the most comfortable months.
- Contact: ${siteConfig.contact.email}
`;

const section = (title: string, lines: string[]) => `## ${title}\n\n${lines.join("\n")}\n`;

export function buildLlmsTxt(): string {
  return [
    header(),
    section("Core pages", [
      `- [Home](${abs("/")}): overview of curated yoga retreats in Turkey`,
      `- [All retreats](${abs("/retreats")}): filterable list of yoga retreat listings in Turkey`,
      `- [Turkey yoga retreat hub](${abs("/yoga-retreats/turkey")}): destinations, retreat types, FAQs`,
      `- [About](${abs("/about")}): who runs the site and how listings are chosen`
    ]),
    section(
      "Destinations",
      CITIES.filter((c) => cityHasRetreats(c.slug)).map(
        (c) => `- [Yoga retreats in ${c.name}](${abs(`/yoga-retreats/turkey/${c.slug}`)}): ${c.description}`
      )
    ),
    section(
      "Retreat types",
      CATEGORIES.map((c) => `- [${c.name}](${abs(`/yoga-retreats/turkey/${c.slug}`)}): ${c.description}`)
    ),
    section(
      "Guides and articles",
      [
        ...guides.map((g) => `- [${g.title}](${abs(`/guides/${g.slug}`)}): ${g.excerpt}`),
        ...blogPosts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)}): ${p.metaDescription}`)
      ]
    ),
    ...(retreats.length ? [section("Retreat listings", retreats.map(
      (r) =>
        `- [${r.title}](${abs(`/retreats/${r.slug}`)}): ${r.duration} days in ${r.locationArea}, ${r.yogaStyle}, from ${formatPrice(r.price, r.currency)} per person`
    ))] : []),
    section("Optional", [
      `- [Blog RSS feed](${abs("/feed.xml")})`,
      `- [Full content for LLMs](${abs("/llms-full.txt")})`,
      `- [Sitemap](${abs("/sitemap.xml")})`
    ])
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  const parts: string[] = [header()];

  if (retreats.length) parts.push("## Retreat listings (detail)\n");
  for (const r of retreats) {
    parts.push(
      [
        `### ${r.title}`,
        `URL: ${abs(`/retreats/${r.slug}`)}`,
        `Location: ${r.locationArea}, Turkey · Duration: ${r.duration} days · Price: ${formatPrice(r.price, r.currency)} per person · Style: ${r.yogaStyle}`,
        `Accommodation: ${r.accommodationType} · Suitable for: ${r.suitableFor.join(", ")}`,
        `Teacher: ${r.teacher}`,
        ...(r.rating ? [`Guest rating: ${r.rating}/5 from ${r.reviewCount} reviews on ${r.source?.provider}`] : []),
        `Booking: ${r.source?.url} (data last checked ${r.source?.lastChecked})`,
        r.fullDescription,
        `Highlights: ${r.highlights.join("; ")}`,
        `Included: ${r.inclusions.join("; ")}`,
        `Not included: ${r.exclusions.join("; ")}`,
        `Listed start months: ${r.dates.join(", ")}`,
        ""
      ].join("\n")
    );
  }

  const docs = [
    ...guides.map((g) => ({ ...g, path: `/guides/${g.slug}`, kind: "Guide" })),
    ...blogPosts.map((p) => ({ ...p, path: `/blog/${p.slug}`, kind: "Article" }))
  ];
  for (const d of docs) {
    parts.push(`## ${d.kind}: ${d.title}\nURL: ${abs(d.path)}\nPublished: ${d.publishedAt}\n`);
    for (const c of d.content) parts.push(`### ${c.heading}\n\n${c.body}\n`);
    if (d.faqs.length) {
      parts.push("### FAQ\n");
      for (const f of d.faqs) parts.push(`**${f.question}**\n${f.answer}\n`);
    }
  }

  parts.push(`## Booking\n\nRetreat bookings are completed on BookYogaRetreats via affiliate link: ${AFFILIATE_URL}\n`);
  return parts.join("\n");
}
