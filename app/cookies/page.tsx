import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "How the Grace Finovation Medical Billing website uses cookies.",
  path: "/cookies",
});

export default function Cookies() {
  return (
    <LegalPage title="Cookie policy" path="/cookies" updated="December 5, 2026">
      <p>Cookies are small text files a website stores in your browser.</p>
      <h2>Cookies we use</h2>
      <p>
        This site uses Google Analytics 4 cookies (names starting with <code>_ga</code>) to count visits and see which
        pages are used. We do not use advertising cookies, and we do not sell visitor information.
      </p>
      <h2>Your choices</h2>
      <p>
        You can block or delete cookies in your browser settings, or use Google&apos;s analytics opt-out browser add-on.
        The site works without cookies.
      </p>
      <h2>Contact</h2>
      <p>Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </LegalPage>
  );
}
