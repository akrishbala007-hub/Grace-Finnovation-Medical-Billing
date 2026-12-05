import { ImageResponse } from "next/og";
import { WORDMARK } from "@/lib/brand-paths";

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
        <svg width={WORDMARK.width * 0.52} height={WORDMARK.height * 0.52} viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}>
          <path d={WORDMARK.text} fill="#ffffff" />
          <circle cx={WORDMARK.coin.cx} cy={WORDMARK.coin.cy} r={WORDMARK.coin.r} fill="#e8c55f" />
          <path
            d={WORDMARK.coin.tick}
            fill="none"
            stroke="#0f2a4d"
            strokeWidth={WORDMARK.coin.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d={WORDMARK.sub} fill="#e8c55f" />
        </svg>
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
