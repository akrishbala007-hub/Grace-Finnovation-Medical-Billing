import type { Metadata } from "next";
import { Suspense } from "react";
import { Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { SITE, mailto } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us for a Free Billing Consultation",
  description:
    "Request a free consultation or billing assessment from Grace Finovation Medical Billing. Call +1 (832) 981-3714 or send us a message.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact our team"
        lead="Ask for a free consultation or a billing assessment. Tell us about your practice or supply business, and a billing specialist will reply."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <section className="py-16 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-bold">Reach us directly</h2>
            <ul className="mt-6 space-y-6">
              <li className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-gold-ink" size={22} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Phone (US)</p>
                  <a href={`tel:${SITE.phone}`} className="link-underline">{SITE.phoneDisplay}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 shrink-0 text-gold-ink" size={22} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Email</p>
                  <a href={mailto("Inquiry from the website")} className="link-underline break-all">{SITE.email}</a>
                </div>
              </li>
              {SITE.whatsapp && (
                <li className="flex gap-4">
                  <MessageCircle className="mt-1 shrink-0 text-gold-ink" size={22} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">WhatsApp</p>
                    <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="link-underline">
                      Message us on WhatsApp
                    </a>
                  </div>
                </li>
              )}
              <li className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-gold-ink" size={22} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Office</p>
                  <address className="not-italic leading-relaxed">
                    {SITE.name}<br />
                    {SITE.address.street}<br />
                    {SITE.address.city} {SITE.address.postalCode}, {SITE.address.region}, {SITE.address.countryName}
                  </address>
                </div>
              </li>
              <li className="flex gap-4">
                <Linkedin className="mt-1 shrink-0 text-gold-ink" size={22} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">LinkedIn</p>
                  <a href={SITE.linkedinCompany} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Grace Finovation Medical Billing
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-10 rounded-[var(--radius-panel)] bg-mist p-6">
              <h2 className="text-lg font-semibold">What happens next</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
                <li>We reply to set up a short call at a time that suits you.</li>
                <li>On the call we learn about your payers, volume and current problems.</li>
                <li>For an assessment, we review a sample of denials and aging AR and send you our findings.</li>
              </ol>
            </div>
          </div>

          <div className="order-first lg:order-none"><Suspense fallback={<div className="min-h-[640px] rounded-[var(--radius-panel)] border border-line" />}>
            <ContactForm />
          </Suspense></div>
        </div>
      </section>
    </>
  );
}
