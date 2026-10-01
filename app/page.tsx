import type { Metadata } from "next";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { RetreatCard } from "@/components/retreats/retreat-card";
import { QuickAnswer } from "@/components/ui/quick-answer";
import { SectionHeader } from "@/components/ui/section-header";
import { AffiliateButton } from "@/components/ui/affiliate-button";
import { BlogCard } from "@/components/blog/blog-card";
import { retreatStyles, trustPoints, CITIES, CATEGORIES } from "@/lib/constants";
import { getFeaturedRetreats } from "@/lib/retreats";
import { getFeaturedPosts } from "@/lib/blog";
import { ArrowRight, Sparkles, Star, MapPin, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" }
};

const faqs = [
  {
    question: "How curated are the retreats?",
    answer:
      "Every listing is manually reviewed for host quality, accommodation standards, teaching credentials, and guest support before going live."
  },
  {
    question: "How do I book a retreat?",
    answer:
      "Bookings are completed on our partner site, BookRetreats, where you can check live availability and the exact cancellation terms for each retreat. This site does not take payments."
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
            Find your next retreat with precision, beauty, and calm certainty.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-stone-600">
            Yoga Retreat Turkey curates Turkey&apos;s most refined yoga and wellness stays — then matches
            you in minutes with an AI concierge designed for real preferences.
          </p>
          <div className="flex flex-wrap gap-3">
            <AffiliateButton label="Explore Retreats" size="lg" />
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
            src="/images/retreat-1.svg"
            alt="Aegean Clarity yoga retreat on the Bodrum Peninsula, Turkey"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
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
          person including accommodation and meals. The main regions are Antalya, Muğla (Bodrum, Fethiye, Datça),
          Izmir (Alaçatı) and Cappadocia. This site is an independent guide; bookings are completed on partner site
          BookRetreats.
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

      {/* DESTINATIONS */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
        <SectionHeader
          eyebrow="Turkey destinations"
          title="Turkey's wellness regions. One unmistakable experience."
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
          <AffiliateButton label="See All Retreats on BookRetreats" size="lg" />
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
              Tell us your preferences. Get your shortlist in under a minute.
            </h2>
            <p className="mt-3 text-stone-600">
              Dates, budget, vibe, room style, and wellness focus — we instantly map to your best-fit retreats.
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
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
            <div className="mt-6">
              <Link href="/blog" className="text-sm font-medium text-stone-700 hover:text-stone-900 transition">
                Read all articles →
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

      {/* FINAL CTA */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 md:px-6">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-900">
            Ready to choose your retreat season?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-stone-600">
            Browse hand-picked options now or let our AI concierge prepare your personalised shortlist.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <AffiliateButton label="Browse Retreats" size="lg" />
            <Link href="/match" className="rounded-full border border-stone-300 px-8 py-4 text-base font-medium text-stone-800 transition hover:bg-stone-100">
              Get AI-Matched
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
