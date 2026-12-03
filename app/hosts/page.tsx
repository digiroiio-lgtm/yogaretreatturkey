import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { InquiryForm } from "@/components/forms/inquiry-form";

export const metadata: Metadata = buildMetadata({
  title: "List Your Yoga Retreat in Turkey",
  description:
    "Retreat hosts: get your yoga retreat in Turkey in front of travellers comparing options on Yoga Retreat Turkey.",
  path: "/hosts",
  noindex: true
});


export default function HostsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-7">
          <p className="text-xs uppercase tracking-[0.22em] text-stone-500">Host / Partner</p>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-900">Fill your retreat with aligned, premium-fit guests.</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-stone-600">
            We help high-quality retreat brands convert better through trust-first listing design, AI-powered matching, and concierge-supported enquiries.
          </p>
          <div className="rounded-3xl border border-stone-200 bg-white p-6 text-sm text-stone-700">
          <h2 className="mb-3 text-xl font-semibold text-stone-900">Why partner with us</h2>
            <ul className="mt-3 space-y-2">
              <li>• Premium brand presentation that protects your pricing power</li>
              <li>• Better guest-fit through AI + concierge qualification</li>
              <li>• Transparent lead tracking and conversion support</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-stone-900">List your retreat</h2>
          <InquiryForm />
        </div>
      </div>
    </div>
  );
}
