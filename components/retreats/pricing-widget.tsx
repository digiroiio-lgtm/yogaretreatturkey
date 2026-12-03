import { formatPrice } from "@/lib/retreats";
import { AFFILIATE_URL } from "@/lib/affiliate";

export function PricingWidget({
  price,
  currency,
  duration
}: {
  price: number;
  currency: string;
  duration: number;
}) {
  return (
    <aside className="sticky top-24 rounded-3xl border border-stone-200 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(0,0,0,0.35)]">
      <p className="text-sm text-stone-500">From</p>
      <p className="text-3xl font-semibold text-stone-900">{formatPrice(price, currency)}</p>
      <p className="mt-1 text-sm text-stone-600">for {duration} days · all meals included</p>

      <div className="mt-5 space-y-2">
        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="nofollow sponsored"
          className="block w-full rounded-full bg-stone-900 py-3 text-center text-sm font-medium text-white transition hover:bg-stone-700"
        >
          Reserve Now
        </a>
        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="nofollow sponsored"
          className="block w-full rounded-full border border-stone-300 py-3 text-center text-sm font-medium text-stone-800 transition hover:bg-stone-100"
        >
          Check Availability
        </a>
        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="nofollow sponsored"
          className="block w-full rounded-full border border-emerald-300 bg-emerald-50 py-3 text-center text-sm font-medium text-emerald-800 transition hover:bg-emerald-100"
        >
          View on BookRetreats
        </a>
      </div>

      <p className="mt-4 text-xs text-stone-500">
        Booking is completed on partner site BookRetreats. Inclusions and cancellation terms vary by retreat — check the listing before you book.
      </p>
    </aside>
  );
}
