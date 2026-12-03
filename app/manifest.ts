import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Yoga Turkey",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5efe6",
    theme_color: "#f5efe6",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }]
  };
}
