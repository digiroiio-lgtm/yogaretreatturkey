import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const alt = "Yoga Retreat Turkey — curated yoga retreats in Antalya, Muğla, Izmir and Cappadocia";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    title: "Curated yoga retreats in Turkey",
    subtitle: "Antalya · Muğla · Izmir · Cappadocia"
  });
}
