/**
 * Affiliate configuration — the ONLY place booking links are defined.
 *
 * Every "Book" / "Check availability" button on the site goes through these helpers,
 * so changing partner or tracking ID here updates the whole site.
 *
 * TODO (before going live): paste the tracking parameters from the BookYogaRetreats
 * affiliate dashboard into AFFILIATE_PARAMS, e.g. { affiliate: "12345" }.
 * Until then links go to BookYogaRetreats without tracking and the build prints a warning.
 */
export const AFFILIATE_PARTNER = {
  name: "BookYogaRetreats",
  host: "www.bookyogaretreats.com",
  /** Partner page listing all yoga retreats in Turkey — used when no specific listing is known. */
  turkeyUrl: "https://www.bookyogaretreats.com/all/d/europe/turkey"
} as const;

export const AFFILIATE_PARAMS: Record<string, string> = {};

const hasTracking = Object.keys(AFFILIATE_PARAMS).length > 0;

if (!hasTracking && process.env.NODE_ENV === "production") {
  console.warn(
    "[affiliate] AFFILIATE_PARAMS is empty — BookYogaRetreats links are not tracked. Fill lib/affiliate.ts before deploying."
  );
}

/** Adds the affiliate tracking parameters to a BookYogaRetreats URL. */
export function withAffiliate(url: string): string {
  const u = new URL(url);
  for (const [key, value] of Object.entries(AFFILIATE_PARAMS)) u.searchParams.set(key, value);
  return u.toString();
}

/** Generic "browse all Turkey retreats" link. */
export const AFFILIATE_URL = withAffiliate(AFFILIATE_PARTNER.turkeyUrl);

/** Booking link for a single retreat: its own listing when imported, otherwise the Turkey overview. */
export function bookingUrl(retreat?: { source?: { url: string } }): string {
  return withAffiliate(retreat?.source?.url ?? AFFILIATE_PARTNER.turkeyUrl);
}

export const AFFILIATE_REL = "nofollow sponsored noopener";

export const AFFILIATE_PROPS = {
  href: AFFILIATE_URL,
  target: "_blank",
  rel: AFFILIATE_REL
} as const;
