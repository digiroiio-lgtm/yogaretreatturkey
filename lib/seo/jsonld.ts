import { siteConfig } from "@/lib/site";
import type { BlogPost, Guide, Retreat } from "@/lib/types";
import { bookingUrl } from "@/lib/affiliate";

type Json = Record<string, unknown>;

export const absoluteUrl = (path = "/") =>
  path.startsWith("http") ? path : `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

export const ids = {
  organization: () => `${siteConfig.url}/#organization`,
  website: () => `${siteConfig.url}/#website`
};

const withContext = (node: Json): Json => ({ "@context": "https://schema.org", ...node });

export function organizationLd(): Json {
  return withContext({
    "@type": "Organization",
    "@id": ids.organization(),
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logo) },
    email: siteConfig.contact.email,
    ...(siteConfig.sameAs.length ? { sameAs: siteConfig.sameAs } : {})
  });
}

export function websiteLd(): Json {
  return withContext({
    "@type": "WebSite",
    "@id": ids.website(),
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": ids.organization() }
  });
}

export function breadcrumbLd(items: { label: string; href?: string }[]): Json {
  return withContext({
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {})
    }))
  });
}

export function faqLd(faqs: { question: string; answer: string }[]): Json {
  return withContext({
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  });
}

export function itemListLd(items: { name: string; path: string }[]): Json {
  return withContext({
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path)
    }))
  });
}

export function collectionPageLd(opts: {
  name: string;
  description: string;
  path: string;
  about?: string;
  items?: { name: string; path: string }[];
}): Json {
  return withContext({
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    isPartOf: { "@id": ids.website() },
    publisher: { "@id": ids.organization() },
    ...(opts.about
      ? { about: { "@type": "Place", name: opts.about, containedInPlace: { "@type": "Country", name: "Turkey" } } }
      : {}),
    ...(opts.items?.length
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: opts.items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: absoluteUrl(item.path)
            }))
          }
        }
      : {})
  });
}

export function webPageLd(
  type: "AboutPage" | "ContactPage" | "WebPage",
  opts: { name: string; description: string; path: string }
): Json {
  return withContext({
    "@type": type,
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    isPartOf: { "@id": ids.website() },
    publisher: { "@id": ids.organization() }
  });
}

/**
 * Trip markup for a listing. Intentionally omits aggregateRating / review:
 * rating data in the catalogue is not independently verified.
 */
export function tripLd(retreat: Retreat): Json {
  const url = absoluteUrl(`/retreats/${retreat.slug}`);
  return withContext({
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name: retreat.title,
    description: retreat.shortDescription,
    url,
    image: retreat.images.map(absoluteUrl),
    touristType: retreat.suitableFor,
    provider: { "@id": ids.organization() },
    offers: {
      "@type": "Offer",
      url: bookingUrl(retreat),
      price: retreat.price,
      priceCurrency: retreat.currency,
      availability: "https://schema.org/InStock",
      seller: { "@id": ids.organization() }
    }
  });
}

export function articleLd(
  post: Pick<BlogPost, "title" | "metaDescription" | "coverImage" | "publishedAt"> & {
    path: string;
    updatedAt?: string;
    author?: { name: string; role: string };
  }
): Json {
  const url = absoluteUrl(post.path);
  return withContext({
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(post.coverImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    inLanguage: "en",
    author: post.author
      ? { "@type": "Person", name: post.author.name, jobTitle: post.author.role }
      : { "@id": ids.organization() },
    publisher: { "@id": ids.organization() }
  });
}

export const guideArticleLd = (guide: Guide, path: string) =>
  articleLd({
    title: guide.title,
    metaDescription: guide.metaDescription,
    coverImage: guide.coverImage,
    publishedAt: guide.publishedAt,
    updatedAt: guide.updatedAt,
    path
  });
