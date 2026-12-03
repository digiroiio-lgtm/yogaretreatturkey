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

export type Retreat = {
  id: string;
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
  rating: number;
  reviewCount: number;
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
