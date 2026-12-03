import { getPostBySlug } from "@/lib/blog";
import { blogPosts } from "@/lib/data/blog";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return renderOgImage({ eyebrow: post?.category ?? "Blog", title: post?.title ?? "Yoga retreat blog" });
}
