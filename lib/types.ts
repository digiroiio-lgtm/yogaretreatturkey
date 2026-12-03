export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "All levels";

export type BlogPost = {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  content: { heading: string; body: string }[];
  faqs: { question: string; answer: string }[];
  author: { name: string; role: string; bio: string };
  publishedAt: string;
  updatedAt?: string;
  readTime: number;
  category: string;
  tags: string[];
  coverImage: string;
  featured: boolean;
};

export type Guide = {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  content: { heading: string; body: string }[];
  faqs: { question: string; answer: string }[];
  coverImage: string;
  readTime: number;
  publishedAt: string;
  updatedAt?: string;
};

/** Where an imported retreat's data comes from. Retreats without a source are placeholders. */
export type RetreatSource = {
  provider: "BookYogaRetreats";
  /** Full listing URL on bookyogaretreats.com (without affiliate parameters). */
  url: string;
  /** Date the data was last checked against the partner listing (YYYY-MM-DD). */
  lastChecked: string;
};

export type Retreat = {
  id: string;
  source?: RetreatSource;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  locationArea: string;
  price: number;
  currency: string;
  duration: number;
  dates: string[];
  yogaStyle: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  teacher: string;
  /** Guest rating as shown on the partner listing. Only set for imported retreats — never invent it. */
  rating?: number;
  reviewCount?: number;
  images: string[];
  accommodationType: string;
  tags: string[];
  suitableFor: string[];
  featured: boolean;
  wellnessExtras: string[];
  schedule: { time: string; activity: string }[];
  hostProfile: {
    name: string;
    role: string;
    bio: string;
    avatar: string;
  };
};
