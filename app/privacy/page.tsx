import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Grace Finovation Medical Billing collects and uses information from visitors to its website.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" path="/privacy" updated="December 5, 2026">
      <p>
        This policy explains how {SITE.name} handles information collected through this website. It does not cover
        patient information we process for clients, which is governed by each client agreement and HIPAA business
        associate agreement.
      </p>
      <h2>Information you give us</h2>
      <p>
        When you use our contact form or email us, we receive your name, business email, phone number if you give it,
        your practice type and your message. We use this information only to reply to you and to discuss our services.
      </p>
      <h2>Please do not send patient information</h2>
      <p>
        Do not include patient health information in the contact form or in ordinary email. If you become a client, we
        agree secure channels for patient information with you.
      </p>
      <h2>Analytics</h2>
      <p>
        We use Google Analytics 4 to understand how visitors use the site, such as which pages are viewed. Google
        Analytics uses cookies and similar technologies. See our <a href="/cookies">cookie policy</a>.
      </p>
      <h2>Service providers</h2>
      <p>
        Our website is hosted by a third-party hosting provider, and contact form messages may be delivered through an
        email delivery service. These providers process information only to provide their services to us.
      </p>
      <h2>Retention and your choices</h2>
      <p>
        We keep inquiry emails for as long as needed to respond and to keep a record of our business communications. To
        ask us to correct or delete information you sent us, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        {SITE.name}, {SITE.address.street}, {SITE.address.city} {SITE.address.postalCode}, {SITE.address.region},{" "}
        {SITE.address.countryName}. Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
