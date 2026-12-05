import Image from "next/image";
import { BadgeCheck, CircleDollarSign, ShieldCheck } from "lucide-react";

/**
 * Hero visual: the CEO's portrait with frosted-glass status cards
 * that show the work our team tracks on each claim.
 */
export default function HeroPortrait() {
  return (
    <figure className="relative mx-auto w-full max-w-[520px] pb-6 lg:pb-0">
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_70%_30%,rgba(212,167,44,0.28),transparent_60%)]" />
      <div className="relative overflow-hidden rounded-[32px] border border-white shadow-[0_40px_80px_-40px_rgba(10,27,51,0.55)]">
        <Image
          src="/images/bala-gunasekaran-ceo.jpg"
          alt="Balakrishnan Gunasekaran, CEO of Grace Finovation Medical Billing"
          width={900}
          height={900}
          priority
          sizes="(min-width: 1024px) 520px, 90vw"
          className="h-auto w-full"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent px-6 pb-5 pt-16 text-white">
          <figcaption>
            <span className="block font-[family-name:var(--font-display)] text-lg font-semibold">Balakrishnan Gunasekaran</span>
            <span className="block text-sm text-white/80">Chief Executive Officer</span>
          </figcaption>
        </div>
      </div>

      <div className="glass-light absolute -left-4 top-8 hidden items-center gap-3 rounded-2xl border border-white/70 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(10,27,51,0.45)] sm:flex lg:-left-12">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-100 text-harbor"><BadgeCheck size={18} aria-hidden="true" /></span>
        <span className="text-left leading-tight">
          <span className="block text-sm font-semibold text-ink">Eligibility verified</span>
          <span className="block text-xs text-muted">L8000-RT, mastectomy bra</span>
        </span>
      </div>

      <div className="glass-light absolute -right-3 top-1/2 hidden items-center gap-3 rounded-2xl border border-white/70 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(10,27,51,0.45)] sm:flex lg:-right-8">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><CircleDollarSign size={18} aria-hidden="true" /></span>
        <span className="text-left leading-tight">
          <span className="block text-sm font-semibold text-ink">Claim paid</span>
          <span className="block text-xs text-muted">90837, psychotherapy</span>
        </span>
      </div>

      <div className="glass-light absolute -bottom-2 left-6 hidden items-center gap-3 rounded-2xl border border-white/70 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(10,27,51,0.45)] sm:flex lg:bottom-24 lg:-left-10">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-soft text-gold-ink"><ShieldCheck size={18} aria-hidden="true" /></span>
        <span className="text-left leading-tight">
          <span className="block text-sm font-semibold text-ink">HIPAA compliant</span>
          <span className="block text-xs text-muted">PHI safeguards and BAAs</span>
        </span>
      </div>
    </figure>
  );
}
