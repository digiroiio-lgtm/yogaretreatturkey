import { formatPrice } from "@/lib/retreats";
import { AFFILIATE_PARTNER, AFFILIATE_REL } from "@/lib/affiliate";

export function PricingWidget({
  price,
  currency,
  duration,
  href
}: {
  price: number;
  currency: string;
  duration: number;
  /** Affiliate booking URL for this retreat. */
  href: string;
}) {
  return (
    <aside className="sticky top-24 rounded-3xl border border-stone-200 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(0,0,0,0.35)]">
      <p className="text-sm text-stone-500">From</p>
      <p className="text-3xl font-semibold text-stone-900">{formatPrice(price, currency)}</p>
      <p className="mt-1 text-sm text-stone-600">per person · {duration} days</p>

      <div className="mt-5 space-y-2">
        <a
          href={href}
          target="_blank"
          rel={AFFILIATE_REL}
          className="block w-full rounded-full bg-stone-900 py-3 text-center text-sm font-medium text-white transition hover:bg-stone-700"
        >
          Check Availability
        </a>
        <a
          href={href}
          target="_blank"
          rel={AFFILIATE_REL}
          className="block w-full rounded-full border border-stone-300 py-3 text-center text-sm font-medium text-stone-800 transition hover:bg-stone-100"
        >
          View on {AFFILIATE_PARTNER.name}
        </a>
      </div>

      <p className="mt-4 text-xs text-stone-500">
        Booking is completed on partner site {AFFILIATE_PARTNER.name}. Inclusions and cancellation terms vary by retreat —
        check the listing before you book.
      </p>
    </aside>
  );
}
