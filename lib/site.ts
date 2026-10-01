export const siteConfig = {
  name: "Yoga Retreat Turkey",
  description:
    "Discover curated luxury yoga retreats in Turkey — Antalya, Muğla, Izmir and Cappadocia. AI-powered matching for mindful travelers.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yogaretreatturkey.com").replace(/\/$/, ""),
  locale: "en_US",
  logo: "/icon.svg",
  // Add verified social profile URLs here once they exist; they feed Organization.sameAs.
  sameAs: [] as string[],
  contact: {
    email: "hello@yogaretreatturkey.com",
    whatsappNumber: "905551112233"
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    bing: process.env.BING_SITE_VERIFICATION
  },
  // Static content dates used for sitemap/lastmod (ISO). Bump when page content changes.
  contentUpdatedAt: "2026-03-01"
};
