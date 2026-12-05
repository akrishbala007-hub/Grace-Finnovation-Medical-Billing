import Link from "next/link";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { COMPANY_LINKS, CORE_LINKS, SPECIALTY_LINKS } from "@/lib/nav";
import TrustBadges from "./TrustBadges";
import { SITE, mailto } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {SITE.name} is an offshore medical billing and revenue cycle management company in Coimbatore,
            India. We work for US behavioral health practices, DME suppliers and medical practices.
          </p>
          <div className="mt-5">
            <TrustBadges tone="light" size="md" />
          </div>
          <a
            href={SITE.linkedinCompany}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-gold-300"
          >
            <Linkedin size={17} aria-hidden="true" /> Follow us on LinkedIn
          </a>
        </div>

        <nav aria-label="Specialties">
          <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold text-gold-300">Specialties</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {SPECIALTY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 font-[family-name:var(--font-display)] text-sm font-semibold text-gold-300">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {COMPANY_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
            <li><Link href="/blog" className="hover:text-white">Insights</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold text-gold-300">Services</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {CORE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="hover:text-white">All services</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold text-gold-300">Contact</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
              <a href={`tel:${SITE.phone}`} className="hover:text-white">{SITE.phoneDisplay} (US)</a>
            </li>
            <li className="flex gap-3">
              <Mail size={17} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
              <a href={mailto()} className="break-all hover:text-white">{SITE.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
              <address className="not-italic">
                {SITE.address.street},<br />
                {SITE.address.city} {SITE.address.postalCode}, {SITE.address.region}, {SITE.address.countryName}
              </address>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-white/55">
            We are HIPAA compliant. Please do not send patient health information through this website or
            by email; we share PHI only through secure channels agreed with each client.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/cookies" className="hover:text-white">Cookie policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
