import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Page-specific image path; defaults to the site-wide generated card (/opengraph-image). */
  image?: string;
  /** Set when the route has its own opengraph-image file, which then supplies the image. */
  ownOgImage?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Consistent per-page metadata: canonical, complete Open Graph (url/type/siteName/locale)
 * and Twitter card. The title is given without the site suffix (layout template adds it).
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  ownOgImage,
  type = "website",
  noindex,
  publishedTime,
  modifiedTime
}: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const images = ownOgImage ? undefined : [{ url: image ?? "/opengraph-image" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
      ...(images ? { images } : {})
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images } : {})
    }
  };
}
