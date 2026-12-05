import { LockKeyhole, ShieldCheck } from "lucide-react";

const BADGES = [
  { label: "HIPAA compliant", icon: ShieldCheck },
  { label: "SOC 2 compliant", icon: LockKeyhole },
];

/** Compact compliance badges for the utility bar, hero and footer. */
export default function TrustBadges({ tone = "dark", size = "sm" }: { tone?: "dark" | "light"; size?: "sm" | "md" }) {
  const pill =
    tone === "light"
      ? "border-white/25 bg-white/10 text-white"
      : "border-navy/15 bg-white text-ink shadow-[0_1px_0_rgba(10,27,51,0.04)]";
  const pad = size === "md" ? "px-3.5 py-2 text-sm" : "px-2.5 py-1 text-xs";
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Compliance">
      {BADGES.map(({ label, icon: Icon }) => (
        <li key={label} className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${pill} ${pad}`}>
          <Icon size={size === "md" ? 16 : 13} className={tone === "light" ? "text-gold-300" : "text-gold-ink"} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}
