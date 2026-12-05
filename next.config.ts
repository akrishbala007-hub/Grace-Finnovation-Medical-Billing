import type { NextConfig } from "next";

const OFFICIAL = "https://gracefinovationmedicalbilling.com";

/**
 * Host redirects: every alternate host sends visitors (and Google) to the
 * official domain with a permanent redirect, keeping the path.
 * These only take effect for domains attached to this deployment.
 */
const alternateHosts = [
  "www.gracefinovationmedicalbilling.com",
  "gracefinnovationmedicalbilling.com",
  "www.gracefinnovationmedicalbilling.com",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      ...alternateHosts.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: `${OFFICIAL}/:path*`,
        permanent: true,
      })),
      // Old in-page anchors on the single services page now have their own pages.
      { source: "/services/rcm", destination: "/services/revenue-cycle-management", permanent: true },
      { source: "/services/dme", destination: "/services/dme-billing", permanent: true },
      { source: "/services/vob", destination: "/services/insurance-verification", permanent: true },
      { source: "/services/credentialing", destination: "/services/provider-credentialing", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
    ];
  },
};

export default nextConfig;
