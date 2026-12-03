import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { buildMetadata } from "@/lib/seo/metadata";
import { webPageLd } from "@/lib/seo/jsonld";
import { siteConfig } from "@/lib/site";

const description =
  "Yoga Retreat Turkey is an independent English-language guide and directory to yoga retreats in Turkey. Learn how we choose listings and how the site earns money.";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description,
  path: "/about"
});

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 md:px-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <p className="mt-6 text-xs uppercase tracking-[0.22em] text-stone-500">About Yoga Retreat Turkey</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-stone-900">
        An independent guide to yoga retreats in Turkey
      </h1>
      <div className="mt-7 space-y-6 text-stone-700">
        <p>
          Yoga Retreat Turkey helps travellers compare yoga and wellness retreats across Turkey&apos;s main retreat
          regions: Antalya, Muğla (Bodrum, Fethiye, Datça), Izmir (Alaçatı) and Cappadocia. Turkey offers a wide range
          of settings — from Aegean cliff villas to cave-hotel retreats — and we aim to make them easier to compare.
        </p>

        <h2 className="pt-2 text-2xl font-semibold text-stone-900">What we do</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>List retreats with per-person prices, durations, inclusions and exclusions side by side.</li>
          <li>Publish planning guides: costs, best months, what to pack and what to expect.</li>
          <li>Offer an AI match tool that ranks listings against your budget, dates and style.</li>
        </ul>

        <h2 className="pt-2 text-2xl font-semibold text-stone-900">How the site makes money</h2>
        <p>
          Booking links on this site are affiliate links to our partner BookYogaRetreats. If you book through them we may
          earn a commission at no extra cost to you. We do not take payments ourselves, and the retreat host and
          BookYogaRetreats set final prices, availability and cancellation terms — always confirm them before you book.
        </p>

        <h2 className="pt-2 text-2xl font-semibold text-stone-900">Contact</h2>
        <p>
          Questions, corrections or partnership ideas:{" "}
          <a className="underline" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          . Retreat hosts can find more information on the{" "}
          <Link className="underline" href="/hosts">
            host page
          </Link>
          .
        </p>
      </div>
      <JsonLd data={webPageLd("AboutPage", { name: "About Yoga Retreat Turkey", description, path: "/about" })} />
    </div>
  );
}
