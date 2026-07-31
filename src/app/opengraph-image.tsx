import { ImageResponse } from "next/og";
import { MegaphoneGlyph } from "@/components/megaphone-glyph";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #0a0a0a 0%, #1c1c1f 100%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "#fafafa",
            }}
          >
            <MegaphoneGlyph size={40} color="#0a0a0a" strokeWidth={2.25} />
          </div>
          <div style={{ fontSize: 36, fontWeight: 600 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05 }}>
            {siteConfig.tagline}
          </div>
          <div style={{ fontSize: 30, color: "#a1a1aa", maxWidth: 900 }}>
            Next.js · Tailwind CSS · shadcn/ui · SEO · Playwright QA
          </div>
        </div>
      </div>
    ),
    size,
  );
}
