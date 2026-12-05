import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "Terms for using the Grace Finovation Medical Billing website.",
  path: "/terms",
});

export default function Terms() {
  return (
    <LegalPage title="Terms of service" path="/terms" updated="December 5, 2026">
      <p>By using this website you agree to these terms. Billing services for clients are governed by a separate written agreement.</p>
      <h2>Information on this site</h2>
      <p>
        Articles and service pages are general information about medical billing. They are not legal advice and are not
        a statement of any payer&apos;s coverage for a specific patient. Payer policies change; always check the current
        policy for the plan involved.
      </p>
      <h2>Acceptable use</h2>
      <p>Use this site only for lawful purposes. Do not submit patient health information through the site.</p>
      <h2>Intellectual property</h2>
      <p>The text, design and graphics on this site belong to {SITE.name} unless stated otherwise. Links to third-party policies are provided for reference.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </LegalPage>
  );
}
