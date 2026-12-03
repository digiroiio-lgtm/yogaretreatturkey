import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PricingWidget } from "@/components/retreats/pricing-widget";
import { RetreatCard } from "@/components/retreats/retreat-card";
import { AffiliateButton } from "@/components/ui/affiliate-button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { AFFILIATE_PARTNER, bookingUrl } from "@/lib/affiliate";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { JsonLd } from "@/components/seo/json-ld";
import { QuickAnswer } from "@/components/ui/quick-answer";
import { buildMetadata } from "@/lib/seo/metadata";
import { tripLd } from "@/lib/seo/jsonld";
import { retreats } from "@/lib/data/retreats";
import { Badge } from "@/components/ui/badge";
import { formatPrice, getRetreatBySlug, getSimilarRetreats, getUpcomingMonth } from "@/lib/retreats";
import { MapPin, Star } from "lucide-react";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return retreats.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const retreat = getRetreatBySlug(slug);

  if (!retreat) {
    return {
      title: "Retreat Not Found"
    };
  }

  return buildMetadata({
    title: `${retreat.title}: ${retreat.duration} Days in ${retreat.locationArea}`,
    ownOgImage: true,
    // Placeholder listings (not yet imported from BookYogaRetreats) stay out of the index.
    noindex: !retreat.source,
    description: `${retreat.shortDescription} ${retreat.duration} days from ${formatPrice(retreat.price, retreat.currency)} per person. See inclusions, schedule and dates.`,
    path: `/retreats/${slug}`
  });
}

export default async function RetreatDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const retreat = getRetreatBySlug(slug);

  if (!retreat) notFound();

  const similar = getSimilarRetreats(retreat);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Retreats", href: "/retreats" },
          { label: retreat.title }
        ]}
      />

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="relative h-80 overflow-hidden rounded-3xl border border-stone-200 md:col-span-2 md:h-[420px]">
          <OptimizedImage
            src={retreat.images[0]}
            alt={`${retreat.title} — ${retreat.yogaStyle} retreat in ${retreat.locationArea}, Turkey`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 66vw"
            priority
          />
        </div>
        <div className="grid gap-4">
          {retreat.images.slice(1, 3).map((image, index) => (
            <div key={image} className="relative h-[200px] overflow-hidden rounded-3xl border border-stone-200">
              <OptimizedImage
                src={image}
                alt={`${retreat.title} — gallery photo ${index + 2}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-[1fr_330px]">
        <div className="space-y-10">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-stone-900">{retreat.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-stone-600">
              <p className="inline-flex items-center gap-1">
                <MapPin size={15} /> {retreat.locationArea}
              </p>
              <p>{retreat.duration} days</p>
              <p>{formatPrice(retreat.price, retreat.currency)} per person</p>
              {retreat.rating && retreat.source ? (
                <p className="inline-flex items-center gap-1">
                  <Star size={15} className="fill-amber-400 text-amber-400" />
                  {retreat.rating.toFixed(1)} ({retreat.reviewCount} reviews on {retreat.source.provider})
                </p>
              ) : null}
            </div>
            {retreat.source ? (
              <p className="mt-2 text-xs text-stone-500">
                Details checked against the {retreat.source.provider} listing on{" "}
                <time dateTime={retreat.source.lastChecked}>{retreat.source.lastChecked}</time>.
              </p>
            ) : null}
            <div className="mt-5">
              <QuickAnswer label="At a glance">
                {retreat.title} is a {retreat.duration}-day {retreat.yogaStyle} yoga retreat in {retreat.locationArea},
                Turkey, from {formatPrice(retreat.price, retreat.currency)} per person. Stay: {retreat.accommodationType}.
                Suitable for: {retreat.suitableFor.join(", ")}.
              </QuickAnswer>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-stone-600">{retreat.fullDescription}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {retreat.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <AffiliateButton label={`Check availability on ${AFFILIATE_PARTNER.name}`} href={bookingUrl(retreat)} />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-stone-900">Retreat highlights</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {retreat.highlights.map((item) => (
                <li key={item} className="rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-stone-900">Daily schedule</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-stone-200 bg-white">
              {retreat.schedule.map((item) => (
                <div key={`${item.time}-${item.activity}`} className="grid grid-cols-[90px_1fr] border-b border-stone-100 px-4 py-3 text-sm last:border-0">
                  <p className="font-medium text-stone-900">{item.time}</p>
                  <p className="text-stone-600">{item.activity}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-stone-900">What&apos;s included</h2>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                {retreat.inclusions.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-stone-900">Not included</h2>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                {retreat.exclusions.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-6">
            <h2 className="text-2xl font-semibold text-stone-900">Instructor & host profile</h2>
            <div className="mt-4 flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-stone-200">
                <OptimizedImage
                  src={retreat.hostProfile.avatar}
                  alt={`${retreat.hostProfile.name}, ${retreat.hostProfile.role}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <p className="font-medium text-stone-900">{retreat.hostProfile.name}</p>
                <p className="text-sm text-stone-500">{retreat.hostProfile.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">{retreat.hostProfile.bio}</p>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-6">
            <h2 className="text-2xl font-semibold text-stone-900">Accommodation</h2>
            <p className="mt-2 text-stone-600">{retreat.accommodationType} with curated room categories for private and shared preferences.</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-stone-900">Similar retreats</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {similar.map((item) => (
                <RetreatCard key={item.id} retreat={item} />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <PricingWidget price={retreat.price} currency={retreat.currency} duration={retreat.duration} href={bookingUrl(retreat)} />
          <div className="rounded-3xl border border-stone-200 bg-white p-5">
            <p className="text-sm font-medium text-stone-900">Upcoming dates</p>
            <ul className="mt-3 space-y-2 text-sm text-stone-600">
              {retreat.dates.map((date) => (
                <li key={date}>{getUpcomingMonth(date)}</li>
              ))}
            </ul>
          </div>
          <InquiryForm compact />
        </div>
      </section>

      <JsonLd data={tripLd(retreat)} />
    </div>
  );
}
