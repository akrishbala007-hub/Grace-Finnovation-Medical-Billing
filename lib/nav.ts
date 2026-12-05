/** Lightweight link lists for the header and footer (kept separate from page content). */
export type NavLink = { label: string; href: string; note?: string };

/** Specialty billing. DME and garment billing lead, as the company's main specialization. */
export const SPECIALTY_LINKS: NavLink[] = [
  { label: "DME billing", href: "/services/dme-billing", note: "Claims, HCPCS, authorizations, AR" },
  { label: "Mastectomy garment billing", href: "/services/mastectomy-billing", note: "Bras, breast forms, camisoles" },
  { label: "Compression garment billing", href: "/services/compression-garment-billing", note: "Lymphedema garments, stockings, wraps" },
  { label: "Behavioral health billing", href: "/services/behavioral-health-billing", note: "Practices and treatment programs" },
  { label: "Mental health billing", href: "/services/mental-health-billing", note: "Therapists, counselors, psychologists" },
  { label: "Substance use disorder billing", href: "/services/substance-use-disorder-billing", note: "IOP, PHP and outpatient programs" },
  { label: "Telehealth billing", href: "/services/telehealth-billing", note: "POS 02 and 10, modifiers 95 and 93" },
];

/** DME-only subset, used where the three DME pages are shown together. */
export const DME_LINKS: NavLink[] = SPECIALTY_LINKS.slice(0, 3);

export const CORE_LINKS: NavLink[] = [
  { label: "Medical billing outsourcing", href: "/services/medical-billing-outsourcing", note: "A dedicated offshore billing team" },
  { label: "Revenue cycle management", href: "/services/revenue-cycle-management", note: "The full cycle, one team" },
  { label: "Medical billing", href: "/services/medical-billing", note: "Charge entry to payment posting" },
  { label: "Medical coding", href: "/services/medical-coding", note: "CPT, HCPCS and ICD-10" },
  { label: "Insurance verification (VOB)", href: "/services/insurance-verification", note: "Eligibility and benefits" },
  { label: "Prior authorization", href: "/services/prior-authorization", note: "Requests, follow-up, tracking" },
  { label: "Claim submission", href: "/services/claims-submission", note: "Charge entry and clean claims" },
  { label: "Payment posting", href: "/services/payment-posting", note: "ERAs, EOBs and reconciliation" },
  { label: "AR follow-up and denial management", href: "/services/ar-follow-up-denial-management", note: "Aged claims and appeals" },
  { label: "Provider credentialing", href: "/services/provider-credentialing", note: "CAQH, Medicare, commercial payers" },
];

export const COMPANY_LINKS: NavLink[] = [
  { label: "About us", href: "/about", note: "Who we are and how we work" },
  { label: "Why choose us", href: "/why-choose-us", note: "What makes us different" },
  { label: "How we work", href: "/how-we-work", note: "Onboarding and daily process" },
  { label: "HIPAA compliance", href: "/hipaa-compliance", note: "How we protect patient data" },
  { label: "FAQ", href: "/faq", note: "Answers to common questions" },
];

export const PRIMARY_NAV: NavLink[] = [
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
