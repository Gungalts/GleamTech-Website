import { ImageResponse } from "next/og";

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
          justifyContent: "center",
          padding: "80px",
          background: "#ffffff",
          color: "#09090b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, fontWeight: 600, color: "#2563EB" }}>
          Gleam Tech
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 56,
            fontWeight: 600,
            lineHeight: 1.15,
            maxWidth: 920,
          }}
        >
          ERP dan AI untuk bisnis yang ingin tumbuh
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 28, color: "#52525b" }}>
          Wawasan praktis untuk UMKM, retail, grosir, dan distributor di Indonesia
        </div>
      </div>
    ),
    { ...size }
  );
}
