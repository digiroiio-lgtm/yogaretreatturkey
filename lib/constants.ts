export const navLinks = [
  { href: "/retreats", label: "Retreats" },
  { href: "/yoga-retreats/turkey", label: "Destinations" },
  { href: "/blog", label: "Blog" },
  { href: "/guides", label: "Guides" },
  { href: "/host-a-yoga-retreat-in-turkey", label: "Host a Retreat" },
  { href: "/match", label: "AI Match" },
  { href: "/about", label: "About" }
];

export const retreatStyles = [
  "wellness reset",
  "surf + yoga",
  "women's retreat",
  "couples retreat",
  "detox / healing",
  "luxury teacher-led retreat",
  "digital nomad friendly"
];

export const trustPoints = [
  "✓ 4.7 avg rating · 2,300+ reviews",
  "✓ Curated & verified retreats",
  "✓ Free cancellation options",
  "✓ Airport pickup available"
];

export const CITIES = [
  {
    slug: "antalya",
    name: "Antalya",
    description: "Mediterranean coastline, ancient ruins, and luxury resort culture.",
    nearestAirport: "Antalya (AYT)",
    transferTime: "20–60 min",
    season: "April–November"
  },
  {
    slug: "fethiye",
    name: "Fethiye",
    description:
      "Turkey's busiest retreat hub — pine-covered mountains meeting the Ölüdeniz lagoon and the Lycian Way.",
    nearestAirport: "Dalaman (DLM)",
    transferTime: "45–60 min",
    season: "April–October"
  },
  {
    slug: "bodrum",
    name: "Bodrum",
    description: "Whitewashed Aegean peninsula with boutique villa retreats and sailing culture.",
    nearestAirport: "Bodrum–Milas (BJV)",
    transferTime: "30–50 min",
    season: "May–October"
  },
  {
    slug: "kas",
    name: "Kaş",
    description:
      "A small Lycian fishing town for quiet, small-group retreats with rooftop practice and diving.",
    nearestAirport: "Dalaman (DLM)",
    transferTime: "2h 30m",
    season: "April–October"
  },
  {
    slug: "cappadocia",
    name: "Cappadocia",
    description: "Surreal cave landscapes, hot-air balloon vistas and deep stillness.",
    nearestAirport: "Kayseri (ASR) or Nevşehir (NAV)",
    transferTime: "45–75 min",
    season: "Year-round"
  },
  {
    slug: "istanbul",
    name: "Istanbul",
    description: "Vibrant metropolis bridging Europe and Asia with world-class wellness.",
    nearestAirport: "Istanbul (IST) or Sabiha Gökçen (SAW)",
    transferTime: "45–90 min",
    season: "Year-round"
  }
];

export const CATEGORIES = [
  {
    slug: "luxury",
    name: "Luxury Retreats",
    tag: "luxury",
    description: "High-end retreat experiences with five-star hospitality and exclusive locations."
  },
  {
    slug: "detox",
    name: "Detox Retreats",
    tag: "detox",
    description: "Cleanse, reset, and restore with guided detox programs and functional nutrition."
  },
  {
    slug: "womens",
    name: "Women's Retreats",
    tag: "women's retreat",
    description: "Empowering women-only spaces for healing, connection, and deep restoration."
  }
];

export const RETREAT_TYPES = [
  { slug: "luxury-yoga-retreat", name: "Luxury Yoga Retreat", categoryTag: "luxury" },
  { slug: "detox-retreat", name: "Detox Retreat", categoryTag: "detox" },
  { slug: "womens-retreat", name: "Women's Retreat", categoryTag: "women's retreat" },
  { slug: "beginners-retreat", name: "Beginners Yoga Retreat", categoryTag: null },
  { slug: "spiritual-retreat", name: "Spiritual Retreat", categoryTag: null }
];

export const CITY_LOCATION_MAP: Record<string, string[]> = {
  antalya: ["Antalya", "Antalya Old Town"],
  fethiye: ["Fethiye", "Oludeniz", "Gocek"],
  bodrum: ["Bodrum Peninsula", "Bodrum Coast", "Datca"],
  kas: ["Kas"],
  cappadocia: ["Cappadocia"],
  istanbul: ["Istanbul"]
};

// Slugs of retreats shown in the homepage comparison table.
// Derived from the retreats data source in page.tsx to avoid data duplication.
export const HOMEPAGE_COMPARISON_SLUGS = [
  "aegean-clarity-bodrum",
  "fethiye-surf-flow-week",
  "antalya-womens-sanctuary",
  "kapadokya-breath-and-silence",
  "bodrum-luxe-yacht-retreat"
] as const;

// Selection criteria shown in the E-E-A-T "How We Select" block
export const SELECTION_CRITERIA = [
  { label: "Accommodation quality", detail: "We inspect room standards, cleanliness, privacy, and amenities." },
  { label: "Instructor experience", detail: "Every teacher is verified for credentials, lineage, and teaching continuity." },
  { label: "Guest reviews", detail: "Only retreats with a sustained 4.6+ rating from verified bookings qualify." },
  { label: "Location & environment", detail: "Setting, safety, accessibility, and natural surroundings are assessed on-site or via trusted hosts." },
  { label: "Overall experience quality", detail: "From arrival to departure — we evaluate service touchpoints, meal quality, and holistic flow." }
];

// Price tiers shown in the pricing transparency block
export const PRICE_TIERS = [
  {
    tier: "Budget",
    range: "$600 – $1,200",
    description: "Shared rooms, group classes, simple local meals. Great for first-time retreat guests and longer stays.",
    badge: "Best value"
  },
  {
    tier: "Mid-range",
    range: "$1,200 – $2,000",
    description: "Private or semi-private rooms, smaller groups, quality accommodation and full meal programs.",
    badge: "Most popular"
  },
  {
    tier: "Luxury",
    range: "$2,000 – $4,000+",
    description: "Boutique villas, yacht experiences, private transfers, personalised programs, and premium teaching.",
    badge: "Premium"
  }
];

// Trust signals shown in the homepage trust block
export const TRUST_SIGNALS = [
  { icon: "✔", label: "Real guest reviews", detail: "Every review is from a verified booking — no anonymous submissions." },
  { icon: "✔", label: "Verified hosts only", detail: "All retreat hosts are vetted before listing. We remove listings that fall below standards." },
  { icon: "✔", label: "Secure booking partners", detail: "Reservations are processed through trusted, PCI-compliant booking platforms." },
  { icon: "✔", label: "Free cancellation options", detail: "Most retreats offer flexible cancellation — clearly shown before you book." }
];

// Internal SEO links shown in the homepage hub block and the Top 10 Turkey page.
// Top-10 location/category pages appear first (commercial intent), followed by high-authority
// guide pages which build topical trust and flow PageRank to the money pages.
export const INTERNAL_SEO_LINKS = [
  { href: "/top-10-yoga-retreats-bodrum", label: "Best Yoga Retreats in Bodrum" },
  { href: "/top-10-yoga-retreats-fethiye", label: "Yoga Retreats in Fethiye" },
  { href: "/top-10-yoga-retreats-antalya", label: "Yoga Retreats in Antalya" },
  { href: "/top-10-yoga-retreats-cappadocia", label: "Yoga Retreats in Cappadocia" },
  { href: "/top-10-yoga-retreats-luxury", label: "Luxury Yoga Retreats Turkey" },
  { href: "/top-10-yoga-retreats-detox", label: "Detox Yoga Retreats Turkey" },
  { href: "/top-10-yoga-retreats-womens", label: "Women's Yoga Retreats Turkey" },
  { href: "/top-10-yoga-retreats-affordable", label: "Affordable Yoga Retreats Turkey" },
  // Authority guides — homepage link equity signals high crawl priority to search engines
  { href: "/guides/yoga-retreat-beginners", label: "Beginner's Guide to Yoga Retreats" },
  { href: "/guides/how-to-choose-yoga-retreat", label: "How to Choose a Yoga Retreat" },
  { href: "/guides/yoga-retreat-pricing-guide", label: "Yoga Retreat Pricing: What You Pay For" }
];

// B2B: regions evaluated for hosting/leading a retreat in Turkey.
// Capacity and transfer figures reflect the venue profiles typical of each region
// rather than a single property — see /host-a-yoga-retreat-in-turkey.
export const VENUE_REGIONS = [
  {
    slug: "fethiye",
    name: "Fethiye & Ölüdeniz",
    airport: "Dalaman (DLM)",
    transfer: "45–60 min",
    typicalCapacity: "12–28 guests",
    venueCharacter: "Eco-ranch, mountain valley and pine-forest retreat centres",
    practiceSpace: "Open-sided wooden shalas, most covered and mat-equipped",
    season: "April–October",
    bestFor: "First-time retreat leaders who want an all-inclusive, turnkey venue"
  },
  {
    slug: "antalya",
    name: "Antalya & Geyikbayırı",
    airport: "Antalya (AYT)",
    transfer: "20–60 min",
    typicalCapacity: "10–40 guests",
    venueCharacter: "Wellness hotels and clinical wellness resorts with spa infrastructure",
    practiceSpace: "Indoor studios plus outdoor decks — the most weather-proof option",
    season: "April–November",
    bestFor: "Larger groups, shoulder-season dates and yoga + spa programming"
  },
  {
    slug: "bodrum",
    name: "Bodrum Peninsula",
    airport: "Bodrum–Milas (BJV)",
    transfer: "30–50 min",
    typicalCapacity: "8–20 guests",
    venueCharacter: "Private villas and boutique hotels available for whole-venue hire",
    practiceSpace: "Terraces and garden decks; indoor backup is not always available",
    season: "May–October",
    bestFor: "Premium pricing, exclusive-use buyouts and smaller luxury groups"
  },
  {
    slug: "kas",
    name: "Kaş & the Lycian Coast",
    airport: "Dalaman (DLM)",
    transfer: "2h 30m",
    typicalCapacity: "8–16 guests",
    venueCharacter: "Family-run hotels with rooftop practice space",
    practiceSpace: "Rooftop terraces with sea views; limited wet-weather cover",
    season: "April–October",
    bestFor: "Intimate groups where the town itself is part of the programme"
  },
  {
    slug: "cappadocia",
    name: "Cappadocia",
    airport: "Kayseri (ASR) / Nevşehir (NAV)",
    transfer: "45–75 min",
    typicalCapacity: "10–24 guests",
    venueCharacter: "Cave hotels and stone-built boutique properties",
    practiceSpace: "Converted cave halls — excellent acoustics, fully weather-proof",
    season: "Year-round, best March–May and September–November",
    bestFor: "Meditation-led and off-season retreats"
  }
];

// Verified retreat-leader cost benchmarks. Figures are industry ranges reported by
// retreat-planning publications, not quotes from any single Turkish venue.
export const HOSTING_BENCHMARKS = [
  { label: "Whole-venue hire, one week", value: "$1,000–$10,000+", note: "Scales with group size and exclusivity" },
  { label: "Food & beverage", value: "$40–$80 per guest per day", note: "Turkey sits at the lower end of this range" },
  { label: "Lodging + meals as a share of budget", value: "40–60%", note: "The dominant line item in every retreat budget" },
  { label: "Standard organiser margin", value: "25–40%", note: "15–20% is typical for a first retreat" },
  { label: "Planned break-even point", value: "60–70% capacity", note: "Protects you if a few places do not sell" }
];
