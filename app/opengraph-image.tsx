import { ImageResponse } from "next/og";

export const alt = "Grace Finovation Medical Billing: medical billing and revenue cycle management for US providers";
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
          padding: "72px 80px",
          background: "linear-gradient(160deg, #0f2a4d 0%, #0a1b33 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 48 48">
            <rect width="48" height="48" rx="12" fill="#163a66" />
            <path d="M33.5 15.2A12 12 0 1 0 36 26h-10" fill="none" stroke="#d4a72c" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M26 26l3.2 3.2L36 22.4" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 700 }}>Grace Finovation</div>
            <div style={{ fontSize: 26, color: "rgba(255,255,255,0.7)" }}>Medical Billing</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
            Medical billing and revenue cycle management for US providers
          </div>
          <div style={{ fontSize: 28, color: "#e8c55f" }}>
            DME, mastectomy and compression garments, behavioral health
          </div>
        </div>
        <div style={{ fontSize: 24, color: "rgba(255,255,255,0.65)" }}>gracefinovationmedicalbilling.com</div>
      </div>
    ),
    size,
  );
}
