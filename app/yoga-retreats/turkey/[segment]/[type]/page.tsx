import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RetreatCard } from "@/components/retreats/retreat-card";
import { AffiliateButton } from "@/components/ui/affiliate-button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { getComboRetreats, getFeaturedRetreats, formatPrice } from "@/lib/retreats";
import { JsonLd } from "@/components/seo/json-ld";
import { QuickAnswer } from "@/components/ui/quick-answer";
import { buildMetadata } from "@/lib/seo/metadata";
import { collectionPageLd } from "@/lib/seo/jsonld";
import { CITIES, RETREAT_TYPES } from "@/lib/constants";

type Props = { params: Promise<{ segment: string; type: string }> };

export async function generateStaticParams() {
  return CITIES.flatMap((city) =>
    RETREAT_TYPES.map((rtype) => ({ segment: city.slug, type: rtype.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segment, type } = await params;
  const city = CITIES.find((c) => c.slug === segment);
  const retreatType = RETREAT_TYPES.find((t) => t.slug === type);

  if (!city || !retreatType) return { title: "Not Found" };

  return buildMetadata({
    title: `${retreatType.name} in ${city.name}, Turkey (2026)`,
    description: `Find ${retreatType.name.toLowerCase()} options in ${city.name}, Turkey: typical prices, best months and listed retreats with per-person pricing.`,
    path: `/yoga-retreats/turkey/${segment}/${type}`,
    // Thin pages (no matching retreat) stay out of the index.
    noindex: getComboRetreats(segment, type).length === 0
  });
}

export default async function CityTypePage({ params }: Props) {
  const { segment, type } = await params;
  const city = CITIES.find((c) => c.slug === segment);
  const retreatType = RETREAT_TYPES.find((t) => t.slug === type);

  if (!city || !retreatType) notFound();

  const combined = getComboRetreats(segment, type);
  const displayRetreats = combined.length ? combined : getFeaturedRetreats().slice(0, 4);

  const pageTitle = `${retreatType.name} in ${city.name}, Turkey`;

  const faqs = [
    {
      question: `What is a ${retreatType.name.toLowerCase()} in ${city.name}?`,
      answer: `A ${retreatType.name.toLowerCase()} in ${city.name} combines ${city.name}'s unique landscape and culture with a structured yoga and wellness program. ${city.description}`
    },
    {
      question: `How much does a ${retreatType.name.toLowerCase()} in ${city.name} cost?`,
      answer: combined.length
        ? `Listed ${retreatType.name.toLowerCase()}s in ${city.name} cost ${formatPrice(Math.min(...combined.map((r) => r.price)), combined[0].currency)}–${formatPrice(Math.max(...combined.map((r) => r.price)), combined[0].currency)} per person for ${Math.min(...combined.map((r) => r.duration))}–${Math.max(...combined.map((r) => r.duration))} days, accommodation and meals as listed on each retreat page.`
        : "Prices vary by duration and accommodation type. Across Turkey, expect roughly $1,200–$3,200 per person for 4–8 nights including accommodation and meals."
    },
    {
      question: `When is the best time for a ${retreatType.name.toLowerCase()} in ${city.name}?`,
      answer:
        segment === "cappadocia"
          ? "April through June and September through October offer the clearest skies and most comfortable temperatures for Cappadocia retreats."
          : "May through October is the prime season. June and September offer the best balance of weather, availability, and value."
    },
    {
      question: `Are ${retreatType.name.toLowerCase()}s in ${city.name} suitable for beginners?`,
      answer:
        "Many programs welcome all levels. Check each retreat's 'suitable for' tags — beginners should look for Hatha, Slow Flow, or Yin-focused programs."
    }
  ];

  const relatedCityLinks = CITIES.filter((c) => c.slug !== segment).map((c) => ({
    label: `${retreatType.name} in ${c.name}`,
    href: `/yoga-retreats/turkey/${c.slug}/${type}`
  }));

  const relatedTypeLinks = RETREAT_TYPES.filter((t) => t.slug !== type).slice(0, 3).map((t) => ({
    label: `${t.name} in ${city.name}`,
    href: `/yoga-retreats/turkey/${segment}/${t.slug}`
  }));

  const quickAnswer = combined.length
    ? `We list ${combined.length} ${retreatType.name.toLowerCase()}${combined.length > 1 ? "s" : ""} in ${city.name}, from ${formatPrice(Math.min(...combined.map((r) => r.price)), combined[0].currency)} to ${formatPrice(Math.max(...combined.map((r) => r.price)), combined[0].currency)} per person for ${Math.min(...combined.map((r) => r.duration))}–${Math.max(...combined.map((r) => r.duration))} days. ${city.description}`
    : `We do not list a ${retreatType.name.toLowerCase()} in ${city.name} yet. ${city.description} The picks below are featured retreats elsewhere in Turkey.`;

  return (
    <div>
      <div className="mx-auto w-full max-w-7xl px-4 pt-8 md:px-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Turkey", href: "/yoga-retreats/turkey" },
            { label: city.name, href: `/yoga-retreats/turkey/${segment}` },
            { label: retreatType.name }
          ]}
        />
      </div>

      <section className="bg-[#f5f0ea] border-b border-stone-200 mt-4">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-18">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
            {city.name} · {retreatType.name}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-stone-900 md:text-5xl">
            {pageTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-stone-600">
            Discover the finest {retreatType.name.toLowerCase()} options in {city.name}, Turkey.{" "}
            {city.description}
          </p>
          <div className="mt-6 max-w-3xl">
            <QuickAnswer>{quickAnswer}</QuickAnswer>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <AffiliateButton label={`Book in ${city.name}`} size="lg" />
            <Link
              href="/match"
              className="inline-flex items-center rounded-full border border-stone-300 bg-white px-8 py-4 text-base font-medium text-stone-800 transition hover:bg-stone-100"
            >
              Get AI-Matched
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6">
        <h2 className="text-2xl font-semibold text-stone-900 mb-2">
          {retreatType.name} listings in {city.name}
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          {combined.length} matched retreat{combined.length !== 1 ? "s" : ""}
          {combined.length === 0 && " — showing featured retreats elsewhere in Turkey"}
        </p>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {displayRetreats.map((retreat) => (
            <RetreatCard key={retreat.id} retreat={retreat} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <AffiliateButton label="See All Options on BookRetreats" size="lg" />
        </div>
      </section>

      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6">
          <h2 className="text-lg font-semibold text-stone-900 mb-4">
            {retreatType.name} in Other Turkish Cities
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedCityLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 hover:bg-stone-100 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <h2 className="text-lg font-semibold text-stone-900 mt-8 mb-4">
            Other Retreat Types in {city.name}
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedTypeLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 hover:bg-stone-100 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4 py-14 md:px-6">
        <h2 className="text-2xl font-semibold text-stone-900 mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <FAQAccordion items={faqs} />
      </section>

      <JsonLd
        data={collectionPageLd({
          name: pageTitle,
          description: `${retreatType.name} options in ${city.name}, Turkey.`,
          path: `/yoga-retreats/turkey/${segment}/${type}`,
          about: city.name,
          items: combined.map((r) => ({ name: r.title, path: `/retreats/${r.slug}` }))
        })}
      />
    </div>
  );
}
