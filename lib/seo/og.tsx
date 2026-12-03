import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Shared 1200×630 social card renderer used by all opengraph-image routes. */
export function renderOgImage({ title, eyebrow, subtitle }: { title: string; eyebrow?: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #f5efe6 0%, #e7dccb 100%)",
          color: "#1c1917"
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#78716c" }}>
          {eyebrow ?? "Yoga Retreats · Turkey"}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: title.length > 60 ? 56 : 72, fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", fontSize: 30, color: "#57534e", lineHeight: 1.35 }}>{subtitle}</div>
          ) : null}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#44403c" }}>{siteConfig.name} · yogaretreatturkey.com</div>
      </div>
    ),
    ogSize
  );
}
