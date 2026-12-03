import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RetreatCard } from "@/components/retreats/retreat-card";
import { AffiliateButton } from "@/components/ui/affiliate-button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { getRetreatsByCity, getRetreatsByCategory, getFeaturedRetreats, getCityPriceSummary, formatPrice } from "@/lib/retreats";
import { JsonLd } from "@/components/seo/json-ld";
import { QuickAnswer } from "@/components/ui/quick-answer";
import { buildMetadata } from "@/lib/seo/metadata";
import { collectionPageLd } from "@/lib/seo/jsonld";
import { CITIES, CATEGORIES, RETREAT_TYPES } from "@/lib/constants";

type Props = { params: Promise<{ segment: string }> };

function getSegmentData(segment: string) {
  const city = CITIES.find((c) => c.slug === segment);
  if (city) return { type: "city" as const, data: city };
  const category = CATEGORIES.find((c) => c.slug === segment);
  if (category) return { type: "category" as const, data: category };
  return null;
}

export async function generateStaticParams() {
  return [
    ...CITIES.map((c) => ({ segment: c.slug })),
    ...CATEGORIES.map((c) => ({ segment: c.slug }))
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segment } = await params;
  const found = getSegmentData(segment);
  if (!found) return { title: "Not Found" };

  const { type, data } = found;
  if (type === "city") {
    return buildMetadata({
      title: `Yoga Retreats in ${data.name}, Turkey (2026/2027)`,
      description: `Yoga retreats in ${data.name}, Turkey: ${data.description} Compare prices, retreat lengths and the best months to go.`,
      path: `/yoga-retreats/turkey/${segment}`,
      // Don't index a destination page until it lists at least one retreat.
      noindex: getRetreatsByCity(segment).length === 0
    });
  }
  return buildMetadata({
    title: `${data.name} in Turkey (2026/2027)`,
    description: `Browse curated ${data.name.toLowerCase()} in Turkey. ${data.description} Transparent per-person pricing and clear inclusions.`,
    path: `/yoga-retreats/turkey/${segment}`
  });
}

export default async function SegmentPage({ params }: Props) {
  const { segment } = await params;
  const found = getSegmentData(segment);
  if (!found) notFound();

  const { type, data } = found;

  const retreats =
    type === "city"
      ? getRetreatsByCity(segment)
      : getRetreatsByCategory((data as (typeof CATEGORIES)[number]).tag);

  const fallback = getFeaturedRetreats().slice(0, 4);
  const displayRetreats = retreats.length ? retreats : fallback;

  const cityName = type === "city" ? data.name : undefined;
  const categoryName = type === "category" ? data.name : undefined;
  const pageTitle =
    type === "city"
      ? `Yoga Retreats in ${data.name}, Turkey`
      : `${data.name} in Turkey`;

  const relatedLinks =
    type === "city"
      ? RETREAT_TYPES.map((t) => ({
          label: `${t.name} in ${data.name}`,
          href: `/yoga-retreats/turkey/${segment}/${t.slug}`
        }))
      : (() => {
          const categoryData = data as (typeof CATEGORIES)[number];
          const matchingType = RETREAT_TYPES.find((t) => t.categoryTag === categoryData.tag);
          return CITIES.map((c) => ({
            label: `${data.name} in ${c.name}`,
            href: `/yoga-retreats/turkey/${c.slug}/${matchingType?.slug ?? segment}`
          }));
        })();

  const faqs =
    type === "city"
      ? [
          {
            question: `When is the best time to visit ${data.name} for a yoga retreat?`,
            answer: `The ${data.name} retreat season runs ${(data as (typeof CITIES)[number]).season}. ${segment === "cappadocia" ? "Spring and autumn offer the most comfortable temperatures and the clearest balloon-flight conditions." : "May, June, September, and October give you mid-20s°C temperatures, thinner crowds and lower prices than the July–August peak."}`
          },
          {
            question: `How do I get to ${data.name} for a yoga retreat?`,
            answer: `Fly into ${(data as (typeof CITIES)[number]).nearestAirport}. The transfer to most ${data.name} retreat venues takes ${(data as (typeof CITIES)[number]).transferTime}. Many retreats include airport pickup — check the inclusions list on each listing before booking a separate transfer.`
          },
          {
            question: `What types of yoga retreats are available in ${data.name}?`,
            answer: `${data.name} offers a range of retreat styles including luxury villa programs, detox immersions, women's retreats, and beginners' programs. Check our curated listings for current availability.`
          }
        ]
      : [
          {
            question: `What defines a ${categoryName?.toLowerCase()} in Turkey?`,
            answer:
              type === "category" && segment === "luxury"
                ? "Luxury retreats in Turkey feature private or boutique accommodation, small group sizes (6–12 guests), Michelin-level catering, and highly credentialled teachers. Many include airport transfers, spa treatments, and bespoke programming."
                : type === "category" && segment === "detox"
                ? "Detox retreats in Turkey use a structured combination of therapeutic yoga, clinically-informed nutrition, infrared sauna, and functional wellness assessments. Many source organic produce from local farms."
                : "Women's retreats in Turkey provide safe, supportive environments for female practitioners. They often incorporate hormone wellness education, somatic movement, journaling, and ceremonial practices alongside yoga."
          },
          {
            question: `How much do ${categoryName?.toLowerCase()} cost in Turkey?`,
            answer:
              type === "category" && segment === "luxury"
                ? "Luxury yoga retreats in Turkey range from $2,200 to $3,500+ per person for 5–8 nights, reflecting boutique accommodation, premium service ratios, and high-calibre teachers."
                : "Specialist retreat programs in Turkey average $1,600–$2,400 per person for 5–7 nights including accommodation, meals, and the specific program activities."
          },
          {
            question: "Are these retreats available year-round?",
            answer:
              "Most Turkey retreats run April through October. Some year-round options exist in Antalya and Cappadocia. Check specific retreat dates before booking."
          }
        ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Yoga Retreats", href: "/yoga-retreats" },
    { label: "Turkey", href: "/yoga-retreats/turkey" },
    { label: data.name }
  ];

  const summary = type === "city" ? getCityPriceSummary(segment) : null;
  const quickAnswer =
    type === "city"
      ? summary
        ? `${data.name} currently has ${summary.count} yoga retreat${summary.count > 1 ? "s" : ""} listed here, priced ${formatPrice(summary.minPrice, summary.currency)}${summary.minPrice !== summary.maxPrice ? `–${formatPrice(summary.maxPrice, summary.currency)}` : ""} per person for ${summary.minDuration === summary.maxDuration ? `${summary.minDuration} days` : `${summary.minDuration}–${summary.maxDuration} days`}. The main retreat season is April to October. ${data.description}`
        : `${data.description} We do not list any retreats in ${data.name} yet; the picks below are featured retreats elsewhere in Turkey.`
      : `${data.name} in Turkey are listed with per-person prices and clear inclusions. ${data.description}`;

  return (
    <div>
      <div className="mx-auto w-full max-w-7xl px-4 pt-8 md:px-6">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      <section className="bg-[#f5f0ea] border-b border-stone-200 mt-4">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-18">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
            Turkey · {type === "city" ? "Destination Guide" : "Retreat Type"}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-stone-900 md:text-5xl">
            {pageTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-stone-600">{data.description}</p>
          {type === "city" && (
            <dl className="mt-6 grid max-w-3xl gap-x-8 gap-y-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-stone-500">Nearest airport</dt>
                <dd className="font-medium text-stone-900">
                  {(data as (typeof CITIES)[number]).nearestAirport}
                </dd>
              </div>
              <div>
                <dt className="text-stone-500">Airport transfer</dt>
                <dd className="font-medium text-stone-900">
                  {(data as (typeof CITIES)[number]).transferTime}
                </dd>
              </div>
              <div>
                <dt className="text-stone-500">Retreat season</dt>
                <dd className="font-medium text-stone-900">
                  {(data as (typeof CITIES)[number]).season}
                </dd>
              </div>
            </dl>
          )}
          <div className="mt-6 max-w-3xl">
            <QuickAnswer>{quickAnswer}</QuickAnswer>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <AffiliateButton label={`Book a ${type === "city" ? cityName : categoryName} Retreat`} size="lg" />
            <Link
              href="/match"
              className="inline-flex items-center rounded-full border border-stone-300 bg-white px-8 py-4 text-base font-medium text-stone-800 transition hover:bg-stone-100"
            >
              AI Match Me
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6">
        <h2 className="text-2xl font-semibold text-stone-900 mb-2">
          {type === "city" ? `Retreats in ${data.name}` : data.name}
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          {retreats.length} retreat{retreats.length !== 1 ? "s" : ""} found
          {retreats.length === 0 && " — showing featured picks while we expand this destination"}
        </p>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {displayRetreats.map((retreat) => (
            <RetreatCard key={retreat.id} retreat={retreat} />
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-4">
          <AffiliateButton label="See More Retreats on BookYogaRetreats" size="lg" />
          <p className="text-xs text-stone-400">
            Booking links are affiliate partnerships with BookYogaRetreats.
          </p>
        </div>
      </section>

      {relatedLinks.length > 0 && (
        <section className="border-t border-stone-200 bg-stone-50">
          <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6">
            <h2 className="text-lg font-semibold text-stone-900 mb-4">
              {type === "city" ? "Retreat Types in " + data.name : "This Category by City"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((link) => (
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
      )}

      {type === "city" && (
        <section className="border-t border-stone-200 bg-[#f5f0ea]">
          <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6">
            <h2 className="text-lg font-semibold text-stone-900">
              Leading a retreat rather than joining one?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600">
              Yoga teachers and retreat organisers hiring a venue in {data.name} can compare
              capacity, practice spaces, transfer times and group pricing in our hosting guide.
            </p>
            <Link
              href="/host-a-yoga-retreat-in-turkey"
              className="mt-4 inline-flex items-center rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
            >
              Host a yoga retreat in Turkey →
            </Link>
          </div>
        </section>
      )}

      <section className="mx-auto w-full max-w-4xl px-4 py-14 md:px-6">
        <h2 className="text-2xl font-semibold text-stone-900 mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <FAQAccordion items={faqs} />
      </section>

      <JsonLd
        data={collectionPageLd({
          name: pageTitle,
          description: data.description,
          path: `/yoga-retreats/turkey/${segment}`,
          about: cityName,
          items: retreats.map((r) => ({ name: r.title, path: `/retreats/${r.slug}` }))
        })}
      />
    </div>
  );
}
