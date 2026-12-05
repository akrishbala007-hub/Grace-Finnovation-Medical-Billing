/**
 * Hero visual: a frosted-glass claim worklist, the screen our billers live in.
 * It is an illustration with sample codes, not client data.
 */
const rows = [
  { code: "L8000-RT", item: "Mastectomy bra", payer: "Medicare DME MAC", status: "Eligibility verified", tone: "blue" },
  { code: "L8030-LT", item: "Silicone breast form", payer: "Commercial", status: "Authorization approved", tone: "gold" },
  { code: "A6552-RT", item: "Compression stocking", payer: "Medicare DME MAC", status: "Claim submitted", tone: "blue" },
  { code: "90837", item: "Psychotherapy, 60 min", payer: "Behavioral health plan", status: "Paid", tone: "green" },
  { code: "90791", item: "Diagnostic evaluation", payer: "Medicaid MCO", status: "Denial appealed", tone: "red" },
] as const;

const toneClass = {
  blue: "bg-sky-300/15 text-sky-200 ring-sky-300/30",
  gold: "bg-gold/15 text-gold-300 ring-gold/35",
  green: "bg-emerald-300/15 text-emerald-200 ring-emerald-300/30",
  red: "bg-rose-300/15 text-rose-200 ring-rose-300/30",
};

export default function ClaimLedger() {
  return (
    <figure className="relative">
      <div className="glass-dark rounded-[26px] p-5 md:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-[family-name:var(--font-display)] text-[0.98rem] font-semibold text-white">Claim worklist</p>
            <p className="text-xs text-white/55">Sample of what we track, every working day</p>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
          </div>
        </div>
        <table className="mt-2 w-full text-left text-[0.82rem]">
          <caption className="sr-only">Sample claim worklist with HCPCS and CPT codes and their status</caption>
          <thead className="text-white/50">
            <tr>
              <th scope="col" className="py-2 pr-3 font-medium">Code</th>
              <th scope="col" className="hidden py-2 pr-3 font-medium sm:table-cell">Item or service</th>
              <th scope="col" className="py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.code} className="border-t border-white/[0.08]">
                <td className="py-3 pr-3 align-top">
                  <span className="block font-semibold tabular-nums tracking-wide text-white">{r.code}</span>
                  <span className="block text-[0.75rem] text-white/50 sm:hidden">{r.item}</span>
                </td>
                <td className="hidden py-3 pr-3 align-top sm:table-cell">
                  <span className="block text-white/85">{r.item}</span>
                  <span className="block text-[0.75rem] text-white/45">{r.payer}</span>
                </td>
                <td className="py-3 align-top">
                  <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[0.74rem] font-medium ring-1 ${toneClass[r.tone]}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-center text-xs text-white/45">Illustration with sample codes, not client data.</figcaption>
    </figure>
  );
}
