import { retreats } from "@/lib/data/retreats";
import { CITY_LOCATION_MAP, RETREAT_TYPES } from "@/lib/constants";
import { Retreat } from "@/lib/types";

/** Retreats imported from a real partner listing. Placeholders (no `source`) are excluded. */
export const getVerifiedRetreats = () => retreats.filter((retreat) => retreat.source);

export const getFeaturedRetreats = () => retreats.filter((retreat) => retreat.featured);

export const getRetreatBySlug = (slug: string) => retreats.find((retreat) => retreat.slug === slug);

export const getSimilarRetreats = (current: Retreat) =>
  retreats
    .filter((retreat) => retreat.slug !== current.slug)
    .filter(
      (retreat) =>
        retreat.tags.some((tag) => current.tags.includes(tag)) ||
        retreat.locationArea === current.locationArea
    )
    .slice(0, 3);

export const getRetreatsByCity = (citySlug: string): Retreat[] => {
  const locations = CITY_LOCATION_MAP[citySlug] ?? [];
  return retreats.filter((r) => locations.includes(r.locationArea));
};

const normalizeTag = (tag: string) => tag.replace(/[\u2018\u2019]/g, "'").toLowerCase();

export const getRetreatsByCategory = (tag: string): Retreat[] =>
  retreats.filter((r) => r.tags.some((t) => normalizeTag(t) === normalizeTag(tag)));

/** A city page is only worth indexing when we actually list retreats there. */
export const cityHasRetreats = (citySlug: string): boolean => getRetreatsByCity(citySlug).length > 0;

export const getUpcomingMonth = (date: string) =>
  new Date(date).toLocaleString("en-US", { month: "long", year: "numeric" });

export const formatPrice = (price: number, currency: string) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(price);

/** Retreats that genuinely match a city + retreat-type combination (no featured fallback). */
export const getComboRetreats = (citySlug: string, typeSlug: string): Retreat[] => {
  const type = RETREAT_TYPES.find((t) => t.slug === typeSlug);
  const inCity = getRetreatsByCity(citySlug);
  if (!type?.categoryTag) return inCity;
  const matching = getRetreatsByCategory(type.categoryTag);
  return inCity.filter((r) => matching.some((m) => m.id === r.id));
};

/** Per-city aggregates computed from the catalogue (used for comparison tables). */
export const getCityPriceSummary = (citySlug: string) => {
  const list = getRetreatsByCity(citySlug);
  if (!list.length) return null;
  const prices = list.map((r) => r.price);
  const durations = list.map((r) => r.duration);
  return {
    count: list.length,
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
    minDuration: Math.min(...durations),
    maxDuration: Math.max(...durations),
    currency: list[0].currency
  };
};
