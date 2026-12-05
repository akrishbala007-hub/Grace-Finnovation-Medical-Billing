import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f2a4d" }}>
        <svg width="180" height="180" viewBox="0 0 48 48">
          <rect width="48" height="48" fill="#0f2a4d" />
          <circle cx="24" cy="24" r="14" fill="#d4a72c" />
          <path
            d="M17.9 24.3 22.1 28.5 30.5 19.5"
            fill="none"
            stroke="#0f2a4d"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
