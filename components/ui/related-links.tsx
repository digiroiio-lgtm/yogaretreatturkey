import Link from "next/link";
import { CITIES } from "@/lib/constants";
import { blogPosts } from "@/lib/data/blog";
import { guides } from "@/lib/data/guides";
import { cityHasRetreats } from "@/lib/retreats";

/** Internal-link block for articles: destinations plus sibling guides/posts (excluding the current page). */
export function RelatedLinks({ currentPath }: { currentPath: string }) {
  const articles = [
    ...guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.title })),
    ...blogPosts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title }))
  ]
    .filter((a) => a.href !== currentPath)
    .slice(0, 4);
  const cities = CITIES.filter((c) => cityHasRetreats(c.slug));

  return (
    <section className="mt-14 grid gap-8 md:grid-cols-2">
      <div>
        <h2 className="text-xl font-semibold text-stone-900 mb-3">Explore destinations</h2>
        <ul className="space-y-2 text-sm">
          <li>
            <Link className="text-stone-700 underline" href="/yoga-retreats/turkey">
              Yoga retreats in Turkey: prices, regions and best time
            </Link>
          </li>
          {cities.map((c) => (
            <li key={c.slug}>
              <Link className="text-stone-700 underline" href={`/yoga-retreats/turkey/${c.slug}`}>
                Yoga retreats in {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-xl font-semibold text-stone-900 mb-3">Keep reading</h2>
        <ul className="space-y-2 text-sm">
          {articles.map((a) => (
            <li key={a.href}>
              <Link className="text-stone-700 underline" href={a.href}>
                {a.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
