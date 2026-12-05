import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f2a4d" }}>
        <svg width="180" height="180" viewBox="0 0 48 48">
          <rect width="48" height="48" fill="#0f2a4d" />
          <path d="M33.5 15.2A12 12 0 1 0 36 26h-10" fill="none" stroke="#d4a72c" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 26l3.2 3.2L36 22.4" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
