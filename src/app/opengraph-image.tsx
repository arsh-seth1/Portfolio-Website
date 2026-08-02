import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#030508",
          color: "#eef3f9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#3dffa8",
          }}
        >
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 32, color: "#8b9bb3", maxWidth: 900 }}>
            Senior Software Engineer · Full Stack · AI
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#c5d0e0" }}>
          Fractal Analytics (Philips) · Ex-TCS Digital
        </div>
      </div>
    ),
    { ...size },
  );
}
