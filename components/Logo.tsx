import Link from "next/link";

/**
 * Brand mark: a navy tile with a gold "G" whose crossbar ends in a check,
 * a quiet nod to an approved claim.
 */
export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="48" height="48" rx="12" fill="#0f2a4d" />
      <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="#d4a72c" strokeOpacity="0.45" strokeWidth="1.5" />
      <path
        d="M33.5 15.2A12 12 0 1 0 36 26h-10"
        fill="none"
        stroke="#d4a72c"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26 26l3.2 3.2L36 22.4" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const nameColor = tone === "light" ? "text-white" : "text-ink";
  const subColor = tone === "light" ? "text-white/70" : "text-muted";
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Grace Finovation Medical Billing, home">
      <LogoMark />
      <span className="whitespace-nowrap leading-tight">
        <span className={`block font-[family-name:var(--font-display)] text-[1.15rem] font-bold tracking-[-0.01em] ${nameColor}`}>
          Grace Finovation
        </span>
        <span className={`block text-[0.78rem] font-medium ${subColor}`}>Medical Billing</span>
      </span>
    </Link>
  );
}
