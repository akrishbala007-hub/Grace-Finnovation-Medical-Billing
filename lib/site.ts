/**
 * Single source of truth for brand, domain and contact details.
 * Every page, the footer, metadata and structured data read from here,
 * so the business name and contact details stay identical site-wide.
 */
export const SITE = {
  name: "Grace Finovation Medical Billing",
  shortName: "Grace Finovation",
  /** Earlier spelling of the brand. Used only in structured data (not shown on pages) so search engines connect the two names. */
  formerNames: ["Grace Finnovation Medical Billing", "Grace Finnovation"],
  url: "https://gracefinovationmedicalbilling.com",
  formerDomain: "gracefinnovationmedicalbilling.com",
  tagline: "Your trusted partner in medical billing and revenue cycle management",
  description:
    "Grace Finovation Medical Billing is an offshore medical billing and revenue cycle management company in Coimbatore, India, serving US behavioral health practices, DME suppliers and medical practices.",
  email: "billing@gracefinovationmedicalbilling.com",
  phone: "+18329813714",
  phoneDisplay: "+1 (832) 981-3714",
  /** Set to a full international number (digits only, e.g. "18329813714") to show a WhatsApp button. Left empty until confirmed. */
  whatsapp: "",
  address: {
    street: "D.No.1288/2, Trichy Road, Race Course",
    city: "Coimbatore",
    region: "Tamil Nadu",
    postalCode: "641018",
    country: "IN",
    countryName: "India",
  },
  linkedinCompany: "https://www.linkedin.com/company/grace-finnovation-medical-billing/",
  linkedinCeo: "https://www.linkedin.com/in/balakrishnan-gunasekaran-222207363/",
  gaId: "G-MSZJKC5FDW",
  googleVerification: "google4822edbc6a9dd3a1",
  /** Compliance statements confirmed by the business. */
  compliance: ["HIPAA compliant", "SOC 2 compliant"],
} as const;

export const absoluteUrl = (path = "/") =>
  `${SITE.url}${path === "/" ? "" : path.startsWith("/") ? path : `/${path}`}`;

export const mailto = (subject?: string) =>
  `mailto:${SITE.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
