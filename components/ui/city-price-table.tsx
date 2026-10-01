import Link from "next/link";
import { CITIES } from "@/lib/constants";
import { formatPrice, getCityPriceSummary } from "@/lib/retreats";

/** Server-rendered comparison table computed from the retreat catalogue. */
export function CityPriceTable() {
  const rows = CITIES.map((city) => ({ city, summary: getCityPriceSummary(city.slug) })).filter(
    (row) => row.summary
  );

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Yoga retreat prices and durations by region in Turkey</caption>
        <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
          <tr>
            <th scope="col" className="px-4 py-3">Region</th>
            <th scope="col" className="px-4 py-3">Listed retreats</th>
            <th scope="col" className="px-4 py-3">Price per person</th>
            <th scope="col" className="px-4 py-3">Length</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ city, summary }) => (
            <tr key={city.slug} className="border-t border-stone-100">
              <th scope="row" className="px-4 py-3 font-medium text-stone-900">
                <Link href={`/yoga-retreats/turkey/${city.slug}`} className="hover:underline">
                  {city.name}
                </Link>
              </th>
              <td className="px-4 py-3 text-stone-700">{summary!.count}</td>
              <td className="px-4 py-3 text-stone-700">
                {summary!.minPrice === summary!.maxPrice
                  ? formatPrice(summary!.minPrice, summary!.currency)
                  : `${formatPrice(summary!.minPrice, summary!.currency)} – ${formatPrice(summary!.maxPrice, summary!.currency)}`}
              </td>
              <td className="px-4 py-3 text-stone-700">
                {summary!.minDuration === summary!.maxDuration
                  ? `${summary!.minDuration} days`
                  : `${summary!.minDuration}–${summary!.maxDuration} days`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
