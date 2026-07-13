import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mohamed Aadil — Cyber Security Consultant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B1220",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(37,99,235,0.35) 0%, rgba(11,18,32,0) 60%)"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "10px 26px",
            borderRadius: 999,
            border: "1px solid rgba(37,99,235,0.4)",
            color: "#93C5FD",
            fontSize: 24,
            marginBottom: 32
          }}
        >
          Enterprise Cybersecurity Consulting
        </div>
        <div style={{ display: "flex", color: "white", fontSize: 72, fontWeight: 700 }}>
          Mohamed Aadil
        </div>
        <div style={{ display: "flex", color: "#94A3B8", fontSize: 32, marginTop: 20 }}>
          Cyber Security Consultant · Penetration Tester · SIEM Engineer
        </div>
      </div>
    ),
    { ...size }
  );
}
