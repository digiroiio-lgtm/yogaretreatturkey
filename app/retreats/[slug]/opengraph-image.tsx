import { getRetreatBySlug } from "@/lib/retreats";
import { retreats } from "@/lib/data/retreats";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return retreats.map((r) => ({ slug: r.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const retreat = getRetreatBySlug(slug);
  return renderOgImage({
    eyebrow: retreat ? `${retreat.locationArea} · ${retreat.duration}-day retreat` : undefined,
    title: retreat?.title ?? "Yoga retreat in Turkey",
    subtitle: retreat?.shortDescription
  });
}
