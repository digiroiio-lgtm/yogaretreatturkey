import type { Metadata } from "next";
import { RetreatsListing } from "@/components/retreats/retreats-listing";
import { retreats } from "@/lib/data/retreats";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { collectionPageLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = buildMetadata({
  title: "All Yoga Retreats in Turkey: Compare Prices & Dates",
  description:
    "Browse every yoga retreat we list in Turkey. Filter by location, style, budget and month; each listing shows per-person price, length and inclusions.",
  path: "/retreats"
});

export default function RetreatsPage() {
  return (
    <>
      <RetreatsListing retreats={retreats} />
      <JsonLd
        data={collectionPageLd({
          name: "All Yoga Retreats in Turkey",
          description: "Yoga retreat listings across Turkey.",
          path: "/retreats",
          items: retreats.map((r) => ({ name: r.title, path: `/retreats/${r.slug}` }))
        })}
      />
    </>
  );
}
