import { getGuideBySlug } from "@/lib/blog";
import { guides } from "@/lib/data/guides";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  return renderOgImage({ eyebrow: "Guide", title: guide?.title ?? "Yoga retreat guide" });
}
