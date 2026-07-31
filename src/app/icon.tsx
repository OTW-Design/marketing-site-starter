import { ImageResponse } from "next/og";
import { MegaphoneGlyph } from "@/components/megaphone-glyph";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          borderRadius: 14,
        }}
      >
        <MegaphoneGlyph size={40} color="#ffffff" strokeWidth={2.25} />
      </div>
    ),
    size,
  );
}
