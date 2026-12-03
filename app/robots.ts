import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Search + AI answer-engine crawlers we explicitly welcome (training and retrieval).
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "MistralAI-User",
  "Meta-ExternalAgent",
  "Amazonbot",
  "CCBot",
  "cohere-ai"
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_CRAWLERS, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: ["/api/"] }
    ],
    sitemap: [
      `${siteConfig.url}/sitemap.xml`,
      `${siteConfig.url}/sitemap-pages.xml`,
      `${siteConfig.url}/sitemap-retreats.xml`,
      `${siteConfig.url}/sitemap-locations.xml`,
      `${siteConfig.url}/sitemap-blog.xml`,
      `${siteConfig.url}/sitemap-guides.xml`
    ],
    host: siteConfig.url
  };
}
