"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { CORE_LINKS, DME_LINKS, PRIMARY_NAV, type NavLink } from "@/lib/nav";
import { SITE } from "@/lib/site";

function Dropdown({ label, links, wide = false }: { label: string; links: NavLink[]; wide?: boolean }) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.94rem] font-medium text-ink hover:bg-mist"
        aria-haspopup="true"
      >
        {label}
        <ChevronDown size={15} aria-hidden="true" className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
      </button>
      <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul
          className={`glass-light grid gap-1 rounded-[var(--radius-panel)] border border-line p-2 shadow-[0_24px_48px_-24px_rgba(10,27,51,0.35)] ${
            wide ? "w-[560px] grid-cols-2" : "w-[340px]"
          }`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block rounded-xl px-4 py-3 hover:bg-mist focus-visible:bg-mist">
                <span className="block font-semibold text-ink">{l.label}</span>
                {l.note && <span className="mt-0.5 block text-sm text-muted">{l.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="glass-light sticky top-0 z-50 border-b border-line/80">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <Dropdown label="DME & garments" links={DME_LINKS} />
          <Dropdown label="Services" links={CORE_LINKS} wide />
          {PRIMARY_NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className="whitespace-nowrap rounded-full px-3 py-2 text-[0.94rem] font-medium text-ink hover:bg-mist aria-[current=page]:text-harbor"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={`tel:${SITE.phone}`} className="hidden items-center gap-1.5 whitespace-nowrap text-sm font-medium text-body hover:text-ink 2xl:flex">
            <Phone size={15} aria-hidden="true" /> {SITE.phoneDisplay}
          </a>
          <Link href="/contact?topic=consultation" className="btn-gold whitespace-nowrap !px-5 !py-2.5 text-sm">
            Free consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 rounded-full p-2 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white lg:hidden">
          {/* Any link tap inside the menu closes it. */}
          <nav
            aria-label="Mobile"
            className="container-x py-6"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) setOpen(false);
            }}
          >
            <p className="mb-2 text-sm font-semibold text-gold-ink">DME and garment billing</p>
            <ul className="mb-6 border-y border-line">
              {DME_LINKS.map((l) => (
                <li key={l.href} className="border-b border-line last:border-0">
                  <Link href={l.href} className="block py-3.5 text-lg font-medium text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mb-2 text-sm font-semibold text-gold-ink">Services</p>
            <ul className="mb-6 border-y border-line">
              {CORE_LINKS.map((l) => (
                <li key={l.href} className="border-b border-line last:border-0">
                  <Link href={l.href} className="block py-3.5 text-lg font-medium text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mb-8 border-y border-line">
              {[{ label: "Home", href: "/" }, ...PRIMARY_NAV.filter((l) => !l.href.startsWith("/services"))].map((l) => (
                <li key={l.href} className="border-b border-line last:border-0">
                  <Link href={l.href} className="block py-3.5 text-lg font-medium text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="grid gap-3">
              <Link href="/contact?topic=consultation" className="btn-gold">
                Request a free consultation
              </Link>
              <a href={`tel:${SITE.phone}`} className="btn-navy">
                <Phone size={16} aria-hidden="true" /> Call {SITE.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
