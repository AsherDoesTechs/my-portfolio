import { ImageResponse } from "next/og";

export const alt = "Asher Basco — Web Developer & IT Student";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: 80,
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: 0.8,
          }}
        >
          Asher Basco
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.1,
            marginTop: 24,
          }}
        >
          Building web experiences that work.
        </div>
        <div style={{ fontSize: 32, marginTop: 32, opacity: 0.9 }}>
          Web Developer · React · Next.js · TypeScript
        </div>
      </div>
    ),
    size,
  );
}