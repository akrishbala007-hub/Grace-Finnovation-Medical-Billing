import { SITE, absoluteUrl } from "./site";

/**
 * Schema.org JSON-LD builders. Only facts the business has published are used:
 * no ratings, reviews, certifications or offices are added here.
 */

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.city,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postalCode,
  addressCountry: SITE.address.country,
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: [SITE.shortName, ...SITE.formerNames],
    url: SITE.url,
    logo: absoluteUrl("/apple-icon"),
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    address: postalAddress,
    sameAs: [SITE.linkedinCompany],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: SITE.phone,
        email: SITE.email,
        areaServed: "US",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    alternateName: [SITE.shortName, ...SITE.formerNames],
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#professionalservice`,
    name: SITE.name,
    url: SITE.url,
    image: absoluteUrl("/opengraph-image"),
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    address: postalAddress,
    areaServed: { "@type": "Country", name: "United States" },
    parentOrganization: { "@id": ORG_ID },
    knowsAbout: [
      "Medical billing",
      "Revenue cycle management",
      "Behavioral health billing",
      "DME billing",
      "Mastectomy garment billing",
      "Compression garment billing",
      "Insurance eligibility verification",
      "Denial management",
      "Provider credentialing",
    ],
  };
}

export function serviceSchema(input: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: "US healthcare providers" },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: absoluteUrl(input.path),
    url: absoluteUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: { "@type": "Organization", name: input.author, url: SITE.url },
    publisher: { "@id": ORG_ID },
    image: absoluteUrl("/opengraph-image"),
    inLanguage: "en-US",
  };
}
