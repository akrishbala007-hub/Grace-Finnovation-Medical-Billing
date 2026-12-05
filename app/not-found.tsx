import Link from "next/link";
import { HeroBackdrop } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <HeroBackdrop />
      <div className="container-x relative py-24 md:py-32">
        <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-gold-300">Page not found (404)</p>
        <h1 className="mt-3 max-w-2xl text-[2.3rem] font-bold leading-tight text-white md:text-[3rem]">
          This page is not on our site, or it has moved.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/80">
          Our service pages now have their own addresses. Try one of these instead.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li><Link href="/" className="btn-gold">Home</Link></li>
          <li><Link href="/services" className="btn-outline-light">All services</Link></li>
          <li><Link href="/services/dme-billing" className="btn-outline-light">DME billing</Link></li>
          <li><Link href="/contact" className="btn-outline-light">Contact us</Link></li>
        </ul>
      </div>
    </section>
  );
}
