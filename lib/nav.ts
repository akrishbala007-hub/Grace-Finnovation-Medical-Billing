/** Lightweight link lists for the header and footer (kept separate from page content). */
export type NavLink = { label: string; href: string; note?: string };

export const DME_LINKS: NavLink[] = [
  { label: "DME billing", href: "/services/dme-billing", note: "Claims, HCPCS, authorizations, AR" },
  { label: "Mastectomy garment billing", href: "/services/mastectomy-billing", note: "Bras, breast forms, camisoles" },
  { label: "Compression garment billing", href: "/services/compression-garment-billing", note: "Lymphedema garments, stockings, wraps" },
];

export const CORE_LINKS: NavLink[] = [
  { label: "Medical billing", href: "/services/medical-billing", note: "Charge entry to payment posting" },
  { label: "Behavioral health billing", href: "/services/behavioral-health-billing", note: "Therapists and group practices" },
  { label: "Revenue cycle management", href: "/services/revenue-cycle-management", note: "The full cycle, one team" },
  { label: "AR follow-up and denial management", href: "/services/ar-follow-up-denial-management", note: "Aged claims and appeals" },
  { label: "Insurance verification (VOB)", href: "/services/insurance-verification", note: "Eligibility and benefits" },
  { label: "Provider credentialing", href: "/services/provider-credentialing", note: "CAQH, Medicare, commercial payers" },
];

export const PRIMARY_NAV: NavLink[] = [
  { label: "Behavioral health", href: "/services/behavioral-health-billing" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
