import type { Metadata } from "next";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { RetreatCard } from "@/components/retreats/retreat-card";
import { QuickAnswer } from "@/components/ui/quick-answer";
import { SectionHeader } from "@/components/ui/section-header";
import { AffiliateButton } from "@/components/ui/affiliate-button";
import { BlogCard } from "@/components/blog/blog-card";
import { retreatStyles, trustPoints, CITIES, CATEGORIES, HOMEPAGE_COMPARISON_SLUGS, SELECTION_CRITERIA, PRICE_TIERS, INTERNAL_SEO_LINKS } from "@/lib/constants";
import { getFeaturedRetreats, formatPrice } from "@/lib/retreats";
import { retreats } from "@/lib/data/retreats";
import { getFeaturedPosts } from "@/lib/blog";
import { ArrowRight, CheckCircle2, Sparkles, Star, MapPin, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { IMAGES, BLUR_DATA_URL } from "@/lib/images";

export const metadata: Metadata = {
  title: "Best Yoga Retreats in Turkey 2026 | Compare Prices & Locations",
  description:
    "Find the best yoga retreats in Turkey — compare prices, locations and styles across Bodrum, Fethiye, Antalya and Cappadocia. Per-person prices and inclusions upfront.",
  alternates: { canonical: "/" }
};

const faqs = [
  {
    question: "How curated are the retreats?",
    answer:
      "We shortlist retreats listed on BookYogaRetreats by teacher credentials, accommodation, location, inclusions and guest feedback on the listing. We do not accept payment for placement."
  },
  {
    question: "How do I book a retreat?",
    answer:
      "Bookings are completed on our partner site, BookYogaRetreats, where you can check live availability and the exact cancellation terms for each retreat. This site does not take payments."
  },
  {
    question: "Do you only list Turkey retreats?",
    answer:
      "Turkey is our launch market. Our architecture is built to expand into other premium wellness destinations next."
  },
  {
    question: "Are the retreat prices per person?",
    answer:
      "Yes — all prices shown are per person for the listed duration, including accommodation and meals unless noted otherwise."
  }
];

const featured = getFeaturedRetreats().slice(0, 4);
const posts = getFeaturedPosts().slice(0, 3);

// Derived stats computed from actual retreat data (module-level = computed once at build time)
const retreatCount = retreats.length;
const minPrice = Math.min(...retreats.map((r) => r.price));
const maxPrice = Math.max(...retreats.map((r) => r.price));
const destinationCount = CITIES.length;

// Comparison table retreats derived from the retreats data source using the slug list in constants
const comparisonRetreats = HOMEPAGE_COMPARISON_SLUGS
  .map((slug) => retreats.find((r) => r.slug === slug))
  .filter((r): r is NonNullable<typeof r> => r !== undefined);

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="mx-auto grid w-full max-w-7xl gap-12 px-4 pb-16 pt-12 md:grid-cols-2 md:items-center md:px-6 md:pt-20">
        <div className="space-y-7">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
            Luxury Yoga Retreat Discovery · Turkey
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-900 md:text-6xl">
            Best Yoga Retreats in Turkey
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-stone-600">
            Compare prices, locations and styles — find your perfect yoga retreat in Turkey in minutes.
          </p>
          <div className="flex flex-col gap-2 text-sm text-stone-700">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
              Per-person prices shown upfront
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
              Cancellation terms on every listing
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
              Hand-picked retreats only
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <AffiliateButton label="Find My Retreat" size="lg" />
            <Link
              href="/match"
              className="inline-flex items-center rounded-full border border-stone-300 bg-white px-8 py-4 text-base font-medium text-stone-800 transition hover:bg-stone-100"
            >
              Get AI-Matched
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-600">
            <span>✓ Hand-picked listings</span>
            <span>✓ Per-person pricing</span>
            <span>✓ Cancellation terms shown per retreat</span>
          </div>
        </div>
        <div className="relative h-[440px] overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_30px_60px_-40px_rgba(0,0,0,0.4)]">
          <Image
            src={IMAGES.hero}
            alt="Luxury yoga retreat in Turkey with ocean view and private villa experience"
            fill
            className="object-cover"
            priority
            quality={90}
            sizes="(max-width: 768px) 100vw, 50vw"
            blurDataURL={BLUR_DATA_URL}
            placeholder="blur"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.15em] text-stone-500">Editor&apos;s pick</p>
            <p className="text-lg font-semibold text-stone-900">Aegean Clarity Retreat · Bodrum</p>
            <p className="mt-1 text-xs text-stone-500">7 nights · Vinyasa + Restorative</p>
          </div>
        </div>
      </section>

      {/* QUICK ANSWER */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-10 md:px-6">
        <QuickAnswer label="Yoga retreats in Turkey at a glance">
          Yoga retreats in Turkey typically run 4–8 days from April to October and cost roughly $1,200–$3,200 per
          person including accommodation and meals. The main regions are Fethiye, Bodrum, Antalya, Kaş,
          Izmir (Alaçatı) and Cappadocia. This site is an independent guide; bookings are completed on partner site
          BookYogaRetreats.
        </QuickAnswer>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-stone-200 bg-white/70">
        <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-5 md:grid-cols-4 md:px-6">
          {trustPoints.map((point) => (
            <p key={point} className="text-sm text-stone-700">{point}</p>
          ))}
        </div>
      </section>

      {/* DESTINATIONS – Location SEO Block */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
        <SectionHeader
          eyebrow="Turkey destinations"
          title="Best Yoga Retreat Locations in Turkey"
          description="From Aegean luxury to Cappadocian silence — each region brings its own energy to your practice."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CITIES.map((city) => (
            <Link
              key={city.slug}
              href={`/yoga-retreats/turkey/${city.slug}`}
              className="group rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={15} className="text-stone-400" />
                <p className="text-lg font-medium capitalize text-stone-900">{city.name}</p>
              </div>
              <p className="mt-1 text-sm text-stone-500">{city.description}</p>
              <p className="mt-3 text-xs font-medium text-stone-600 group-hover:text-stone-900 transition">
                View retreats →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* RETREAT STYLES */}
      <section className="border-y border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
          <SectionHeader
            eyebrow="Find your retreat style"
            title="Curated paths for different intentions"
            description="Browse by emotional goal, travel rhythm, and wellness depth."
           
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {retreatStyles.map((style) => (
              <Link
                key={style}
                href="/retreats"
                className="group rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-lg font-medium capitalize text-stone-900">{style}</p>
                <p className="mt-1 text-sm text-stone-500">Curated options available</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED RETREATS */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
        <SectionHeader
          eyebrow="Featured retreats"
          title="High-demand experiences chosen by our editors"
          description="Premium stays with exceptional hosts, service standards, and guest outcomes."
         
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((retreat) => (
            <RetreatCard key={retreat.id} retreat={retreat} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <AffiliateButton label="Compare Top Retreats" size="lg" />
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="border-y border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
          <SectionHeader
            eyebrow="Compare retreats"
            title="Top Yoga Retreats in Turkey at a Glance"
            description="Side-by-side comparison to help you choose the right retreat for your goals, budget, and travel dates."
          />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-sm text-left text-stone-700">
              <thead className="bg-stone-100 text-xs uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="px-5 py-4">Retreat</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Price / person</th>
                  <th className="px-5 py-4">Duration</th>
                  <th className="px-5 py-4">Rating</th>
                  <th className="px-5 py-4">Style</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {comparisonRetreats.map((row) => (
                  <tr key={row.slug} className="hover:bg-stone-50 transition">
                    <td className="px-5 py-4 font-medium text-stone-900">
                      <Link href={`/retreats/${row.slug}`} className="hover:text-stone-600 transition">{row.title}</Link>
                    </td>
                    <td className="px-5 py-4">{row.locationArea}</td>
                    <td className="px-5 py-4 font-medium">{formatPrice(row.price, row.currency)}</td>
                    <td className="px-5 py-4">{row.duration} days</td>
                    <td className="px-5 py-4 text-amber-600 font-medium">{row.rating ? `${row.rating.toFixed(1)} ★` : "—"}</td>
                    <td className="px-5 py-4 text-stone-500">{row.yogaStyle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <Link href="/retreats" className="text-sm font-medium text-stone-700 hover:text-stone-900 transition">
              Browse all retreats →
            </Link>
          </div>
        </div>
      </section>

      {/* HOW WE SELECT – E-E-A-T Block */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
        <div className="md:grid md:grid-cols-2 md:gap-12 md:items-start">
          <div>
            <SectionHeader
              eyebrow="Our editorial standard"
              title="How We Select the Best Yoga Retreats in Turkey"
              description="We compare a short list of retreats instead of listing everything. These are the criteria we use."
            />
            <ul className="mt-8 space-y-4">
              {SELECTION_CRITERIA.map((item) => (
                <li key={item.label} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-stone-900">{item.label}</p>
                    <p className="text-sm text-stone-500">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 md:mt-0 grid gap-4">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
              <p className="text-3xl font-semibold text-stone-900">{retreatCount}</p>
              <p className="text-sm text-stone-600 mt-1">Retreats compared side by side</p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
              <p className="text-3xl font-semibold text-stone-900">{destinationCount}</p>
              <p className="text-sm text-stone-600 mt-1">Destinations across Turkey</p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
              <p className="text-3xl font-semibold text-stone-900">
                {formatPrice(minPrice, "USD")}–{formatPrice(maxPrice, "USD")}
              </p>
              <p className="text-sm text-stone-600 mt-1">Per-person price range of listed retreats</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE BLOCK */}
      <section className="border-y border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
          <SectionHeader
            eyebrow="Budgeting your trip"
            title="How Much Do Yoga Retreats in Turkey Cost?"
            description="Turkey offers exceptional value compared to Bali, Portugal, or the Maldives. Here's what to expect at each price tier."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PRICE_TIERS.map((tier) => (
              <div key={tier.tier} className="rounded-2xl border border-stone-200 bg-white p-6">
                <span className="inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600 mb-3">{tier.badge}</span>
                <p className="text-xl font-semibold text-stone-900">{tier.tier}</p>
                <p className="text-2xl font-bold text-stone-800 mt-1">{tier.range}</p>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">{tier.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-stone-400">Prices are per person for the full retreat duration and include accommodation and meals unless otherwise noted.</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-y border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6">
          <h2 className="text-2xl font-semibold text-stone-900 mb-6">Popular Retreat Categories</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/yoga-retreats/turkey/${cat.slug}`}
                className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-lg font-medium text-stone-900">{cat.name}</p>
                <p className="mt-1 text-sm text-stone-500">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-16 md:grid-cols-3 md:px-6">
        <h2 className="sr-only md:col-span-3">Why use Yoga Retreat Turkey</h2>
        <div className="rounded-3xl border border-stone-200 bg-white p-6">
          <Shield className="text-stone-400 mb-3" size={24} />
          <h3 className="text-lg font-semibold text-stone-900">Curated, not crowded</h3>
          <p className="mt-2 text-sm text-stone-600">We focus on quality over listing volume so your decision stays clear.</p>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-6">
          <Sparkles className="text-stone-400 mb-3" size={24} />
          <h3 className="text-lg font-semibold text-stone-900">AI + human concierge</h3>
          <p className="mt-2 text-sm text-stone-600">Machine speed with hospitality judgment for better-fit recommendations.</p>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-6">
          <Star className="text-stone-400 mb-3" size={24} />
          <h3 className="text-lg font-semibold text-stone-900">Transparent pricing</h3>
          <p className="mt-2 text-sm text-stone-600">Per-person prices for the listed duration, with inclusions and exclusions spelled out on every retreat page.</p>
        </div>
      </section>

      {/* AI MATCH */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 md:flex md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-stone-500">
              <Sparkles size={14} /> AI Concierge
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-stone-900">
              Answer 5 quick questions and get your perfect yoga retreat in Turkey in under 60 seconds.
            </h2>
            <p className="mt-3 text-stone-600">
              Dates, budget, yoga style, room type, and wellness focus — our AI instantly maps your preferences to the best-fit retreats on our platform.
            </p>
          </div>
          <Link
            href="/match"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700 md:mt-0"
          >
            Start AI Match <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="border-t border-stone-200 bg-stone-50">
          <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
            <SectionHeader
              eyebrow="Retreat knowledge"
              title="Guides & insights for better decisions"
              description="Expert articles to help you plan, book, and arrive prepared."
             
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <div key={post.slug} className="flex flex-col">
                  <BlogCard post={post} />
                  <div className="mt-3 px-1">
                    <AffiliateButton
                      label="Browse yoga retreats in Turkey →"
                      size="sm"
                      className="text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-6">
              <Link href="/blog" className="text-sm font-medium text-stone-700 hover:text-stone-900 transition">
                Read all articles →
              </Link>
              <Link href="/guides" className="text-sm font-medium text-stone-700 hover:text-stone-900 transition">
                Browse all guides →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* HOST CTA */}
      <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
        <div className="rounded-3xl border border-stone-200 bg-stone-900 p-8 text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-stone-300">For hosts and retreat brands</p>
          <h2 className="mt-2 text-3xl font-semibold">
            Reach premium global guests without discounting your brand.
          </h2>
          <p className="mt-3 max-w-2xl text-stone-300">
            List once, get qualified enquiries, and scale your occupancy with better-fit guests.
          </p>
          <Link href="/hosts" className="mt-5 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-stone-900">
            Partner with us
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 md:px-6">
        <SectionHeader title="Questions, answered elegantly" align="center" />
        <div className="mt-8">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* INTERNAL LINKING – SEO Hub */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
          <h3 className="text-lg font-semibold text-stone-900 mb-5">Explore More Yoga Retreats in Turkey</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            {INTERNAL_SEO_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="flex items-center gap-2 text-stone-700 hover:text-stone-900 transition font-medium">
                <ArrowRight size={14} className="text-stone-400" /> {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOP 10 PROMO BLOCK */}
      <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
        <div className="rounded-3xl border border-stone-200 bg-stone-50 p-8 md:flex md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-stone-500 mb-2">Expert-curated · 2026 guide</p>
            <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
              Top 10 Yoga Retreats in Turkey
            </h2>
            <p className="mt-2 text-stone-600">
              Explore our expert-picked list of the best retreats in Turkey — compared by price, location, style, and guest rating.
            </p>
          </div>
          <div className="mt-5 md:mt-0 shrink-0">
            <Link
              href="/top-10-yoga-retreats-turkey"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
            >
              View Top 10 Retreats <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 md:px-6">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-900">
            Ready to find the best yoga retreat in Turkey for you?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-stone-600">
            Browse hand-picked retreats now or let our AI concierge prepare your personalised shortlist in under a minute.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <AffiliateButton label="Browse All Retreats" size="lg" />
            <Link href="/match" className="rounded-full border border-stone-300 px-8 py-4 text-base font-medium text-stone-800 transition hover:bg-stone-100">
              Get AI-Matched
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
