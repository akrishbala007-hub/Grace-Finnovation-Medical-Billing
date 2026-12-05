import { MORE_POSTS } from "./blog-more";

/**
 * Insights articles. Body text supports two inline marks:
 * [link text](/path-or-url) and **bold**.
 *
 * Every factual payer rule links to the policy it comes from.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  category: "DME" | "Behavioral health" | "Revenue cycle";
  published: string;
  updated: string;
  services: string[];
  body: Block[];
};

const D = "2026-12-05";

const BASE_POSTS: Post[] = [
  {
    slug: "what-is-dme-medical-billing",
    title: "What is DME medical billing?",
    metaTitle: "What Is DME Medical Billing? A Guide",
    description:
      "DME medical billing explained: how durable medical equipment claims differ from office claims, required documents, HCPCS codes and modifiers.",
    excerpt: "How durable medical equipment claims work, what payers expect before they pay, and where DME billing differs from office billing.",
    category: "DME",
    published: D,
    updated: D,
    services: ["dme-billing", "insurance-verification"],
    body: [
      { type: "p", text: "DME medical billing is the process of getting paid for durable medical equipment, prosthetics, orthotics and supplies (DMEPOS) that a supplier gives to a patient for use at home. Wheelchairs, hospital beds, oxygen equipment, CPAP supplies, breast prostheses and compression garments are all billed this way." },
      { type: "p", text: "The claim form is the same professional claim used by physician offices, the CMS-1500 or its electronic version, the 837P. What makes DME billing different is everything that has to be true before that claim is sent." },
      { type: "h2", text: "How a DME claim differs from an office visit claim" },
      { type: "p", text: "A physician bills for a service the physician performed and documented. A DME supplier bills for an item that someone else ordered, based on a medical record the supplier did not write. The supplier is responsible for having the order and the supporting records on file, and for proving the item was delivered." },
      { type: "ul", items: [
        "**The order comes from a treating practitioner.** Medicare requires a standard written order with specific elements before the claim is submitted.",
        "**The medical record must support the item.** Each Medicare DME policy lists the conditions the record must show.",
        "**Delivery must be proven.** A signed proof of delivery or shipping record is part of the supplier's file.",
        "**Rules are item-specific.** Rental or purchase, replacement intervals and quantity limits differ from one item to the next.",
      ] },
      { type: "h2", text: "Who pays DME claims" },
      { type: "p", text: "Medicare DME claims go to one of four DME Medicare Administrative Contractors (DME MACs), chosen by the state where the patient lives, not where the supplier is. Medicaid programs, Medicare Advantage plans and commercial insurers each process DME under their own rules, and many commercial plans use only contracted suppliers." },
      { type: "h2", text: "HCPCS codes and modifiers" },
      { type: "p", text: "DME items are billed with HCPCS Level II codes. Mastectomy products use L-codes such as L8000 for a mastectomy bra, and compression garments for lymphedema use A-codes added in 2024. The code describes the item, and modifiers add the detail the payer needs to process it." },
      { type: "table", head: ["Modifier type", "What it tells the payer"], rows: [
        ["RT / LT", "Which side of the body the item is for"],
        ["NU / RR / UE", "New purchase, rental, or used equipment"],
        ["KX", "Policy coverage requirements are met, where the policy asks for it"],
        ["GA / GY / GZ", "Whether an Advance Beneficiary Notice was given and whether the item is expected to be denied"],
      ] },
      { type: "p", text: "Modifier rules vary by policy. For example, the DME MACs changed how SC and G-modifiers apply to lymphedema compression items from January 1, 2026, as described in the [Noridian billing article](https://med.noridianmedicare.com/web/jadme/policies/dmd-articles/2026/lymphedema-compression-treatment-items-correct-coding-and-billing-revised-c)." },
      { type: "h2", text: "The DME billing cycle, step by step" },
      { type: "ol", items: [
        "Receive the order and check that it is complete.",
        "Verify insurance eligibility, DME benefits and network status.",
        "Request prior authorization if the payer requires it, and wait for approval.",
        "Confirm the medical record supports the item under the payer's policy.",
        "Deliver the item and keep proof of delivery.",
        "Code the claim with the right HCPCS code, modifiers and units, and submit it.",
        "Post the payment and patient responsibility.",
        "Work any rejection, denial or unpaid claim until it is resolved.",
      ] },
      { type: "h2", text: "Why suppliers outsource DME billing" },
      { type: "p", text: "Small suppliers and boutiques often have one person handling fittings, orders and billing. When billing falls behind, claims age and denials pile up. An outside billing team that knows DMEPOS rules can keep the cycle moving while the supplier focuses on patients. Read more about our [DME billing service](/services/dme-billing), or our guides to [common DME denials](/blog/common-dme-billing-denials) and [mastectomy bra billing](/blog/mastectomy-bra-billing-guide)." },
    ],
  },
  {
    slug: "common-dme-billing-denials",
    title: "Common DME billing denials and how to prevent them",
    metaTitle: "Common DME Billing Denials and Fixes",
    description:
      "The DME denials suppliers see most, from missing orders and modifiers to frequency limits and authorizations, and how to prevent each one.",
    excerpt: "The denials DME suppliers see most often, and the check that prevents each one before the claim goes out.",
    category: "DME",
    published: D,
    updated: D,
    services: ["dme-billing", "ar-follow-up-denial-management"],
    body: [
      { type: "p", text: "Most DME denials are not about whether the patient needed the item. They are about whether the paperwork, codes and timing match the payer's rules. That is good news, because problems of that kind can be caught before the claim is submitted." },
      { type: "p", text: "Below are the denial types we see most often on DME, mastectomy and compression claims, with the check that prevents each one." },
      { type: "h2", text: "1. Eligibility and coverage problems" },
      { type: "p", text: "The patient's coverage ended, the plan changed, or the DME benefit is managed by a different company than the one billed. **Prevention:** verify eligibility and DME benefits before delivery, and re-verify for repeat orders. Our [insurance verification](/services/insurance-verification) page lists what to check." },
      { type: "h2", text: "2. Missing or incomplete orders" },
      { type: "p", text: "Medicare requires a standard written order with set elements before a DME claim is submitted. Commercial plans have similar rules. **Prevention:** check every order against a list of required elements when it arrives, not when the claim is denied." },
      { type: "h2", text: "3. Documentation that does not support the policy" },
      { type: "p", text: "Each Medicare DME policy lists what the medical record must show. For breast prostheses, the record must show a mastectomy. For lymphedema compression items, the claim needs a lymphedema diagnosis that the policy accepts. **Prevention:** read the policy for the item and match the record to it before billing." },
      { type: "h2", text: "4. Wrong or missing modifiers" },
      { type: "p", text: "Missing RT or LT, the wrong rental or purchase modifier, or a policy modifier used when the requirements are not met. **Prevention:** keep a modifier checklist per item, and update it when the DME MAC revises a billing article." },
      { type: "h2", text: "5. Frequency and quantity limits" },
      { type: "p", text: "The patient already received the allowed number of items in the period. CMS, for example, allows three daytime lymphedema garments per affected body part every six months ([CMS](https://www.cms.gov/medicare/payment/fee-schedules/durable-medical-equipment-prosthetic-devices-prosthetics-orthotics-supplies/lymphedema-compression-treatment-items)). **Prevention:** track each patient's history by item and body part, and check it before the order is filled." },
      { type: "h2", text: "6. No authorization, or an authorization that does not match" },
      { type: "p", text: "The payer required prior authorization and none was obtained, or the approved code, quantity or dates differ from what was billed. **Prevention:** record approved codes, units and dates, and compare them with the claim before it is sent." },
      { type: "h2", text: "7. Supplier not enrolled or not contracted" },
      { type: "p", text: "The supplier is not enrolled with the payer, a location is missing from the enrollment, or the plan uses contracted suppliers only. **Prevention:** keep enrollment and credentialing current for every location, and confirm network status during verification. See our [credentialing service](/services/provider-credentialing)." },
      { type: "h2", text: "8. Timely filing" },
      { type: "p", text: "The claim or the correction was sent after the payer's deadline. **Prevention:** work rejections daily and follow up on unpaid claims well before filing limits." },
      { type: "h2", text: "Turn denials into fixes" },
      { type: "p", text: "Fixing each denial one at a time recovers money, but it does not stop the next one. Grouping denials by reason code each month shows which check is missing from the workflow. That is how our [AR and denial management](/services/ar-follow-up-denial-management) team works." },
    ],
  },
  {
    slug: "mastectomy-bra-billing-guide",
    title: "Mastectomy bra billing: a guide for DME suppliers",
    metaTitle: "Mastectomy Bra Billing: A Guide for DME Suppliers",
    description:
      "How to bill mastectomy bras, breast prostheses and camisoles: HCPCS codes, RT/LT modifiers, documentation, replacement limits and common errors.",
    excerpt: "HCPCS codes, side modifiers, documentation and replacement limits for mastectomy bras, breast forms and camisoles.",
    category: "DME",
    published: D,
    updated: D,
    services: ["mastectomy-billing", "dme-billing"],
    body: [
      { type: "p", text: "Post-mastectomy products are a small part of the DME world, but they are billed often and audited closely. CMS reported a 25% improper payment rate for breast prostheses in its 2024 supplemental improper payment data ([CMS MLN](https://www.cms.gov/training-education/medicare-learning-networkr-mln/compliance/medicare-provider-compliance-tips/breast-prostheses)). Most of those errors are about documentation and coding, which a supplier can control." },
      { type: "h2", text: "The codes" },
      { type: "table", head: ["HCPCS", "Item"], rows: [
        ["L8000", "Mastectomy bra without an integrated breast form"],
        ["L8001", "Mastectomy bra with integrated breast form, unilateral"],
        ["L8002", "Mastectomy bra with integrated breast form, bilateral"],
        ["L8015", "External breast prosthesis garment with mastectomy form (camisole)"],
        ["L8020", "Mastectomy form (fabric, foam or fiber filled)"],
        ["L8030", "Silicone breast prosthesis without integral adhesive"],
        ["L8031", "Silicone breast prosthesis with integral adhesive"],
        ["L8035", "Custom breast prosthesis"],
        ["A4280", "Adhesive skin support for a breast prosthesis"],
      ] },
      { type: "p", text: "Code L8000 describes a bra with pockets that hold a breast form against the chest wall. Bras with the form built in are L8001 or L8002 ([CMS policy article A52478](https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleId=52478))." },
      { type: "h2", text: "Medicare requirements to check on every claim" },
      { type: "ul", items: [
        "**A mastectomy in the medical record.** Coverage of a breast prosthesis depends on it.",
        "**A diagnosis code on each claim** that the policy article lists as supporting coverage.",
        "**RT and/or LT modifiers** on the breast prosthesis codes.",
        "**A standard written order** in the file before the claim is sent, and proof of delivery.",
      ] },
      { type: "h2", text: "Camisoles: timing matters" },
      { type: "p", text: "Medicare covers the L8015 camisole in the post-operative period before a permanent prosthesis, or as an alternative to a mastectomy bra and breast prosthesis ([LCD L33317](https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDid=33317)). A camisole billed alongside a bra and form for the same period invites a denial." },
      { type: "h2", text: "No upgrades on bras" },
      { type: "p", text: "Noridian advises that mastectomy bras cannot be billed as an upgrade, because the codes are not defined by fabric, style or cost ([Noridian](https://med.noridianmedicare.com/en/web/jddme/dmepos/prosthetics)). If a patient chooses a more expensive bra, the claim is still for the same code." },
      { type: "h2", text: "Replacement limits vary by payer" },
      { type: "p", text: "Each payer sets its own replacement rules. Aetna's clinical policy, for example, allows up to six mastectomy bra replacements every 12 months ([Aetna CPB 0097](https://www.aetna.com/cpb/medical/data/1_99/0097.html)). Others allow fewer or tie replacements to a change in the patient's condition. Keep a replacement history for each patient and check it against the plan before the fitting." },
      { type: "h2", text: "A simple workflow for boutiques" },
      { type: "ol", items: [
        "Verify the plan, benefit limits and network status before the appointment.",
        "Collect the order and confirm the mastectomy history and diagnosis.",
        "Fit the patient and record the products, sizes and sides.",
        "Bill with the mapped HCPCS codes and RT or LT modifiers.",
        "Post payment and follow up on any unpaid line.",
      ] },
      { type: "p", text: "If your boutique also fits compression sleeves for breast cancer-related lymphedema, those follow a separate policy. See [compression garment billing and insurance verification](/blog/compression-garment-billing-insurance-verification), or our [mastectomy garment billing service](/services/mastectomy-billing)." },
    ],
  },
  {
    slug: "compression-garment-billing-insurance-verification",
    title: "Compression garment billing and insurance verification",
    metaTitle: "Compression Garment Billing & Verification",
    description:
      "Verifying insurance and billing compression garments, including the Medicare lymphedema benefit, garment limits, modifiers and commercial plans.",
    excerpt: "What to verify before dispensing compression garments, and how the Medicare lymphedema benefit changed billing.",
    category: "DME",
    published: D,
    updated: D,
    services: ["compression-garment-billing", "insurance-verification"],
    body: [
      { type: "p", text: "Compression garments are one of the easiest DME items to dispense and one of the easiest to get wrong on a claim. The same sleeve or stocking can be covered, limited or excluded depending on the diagnosis, the payer and how many the patient already has. Verification before dispensing is what keeps these claims clean." },
      { type: "h2", text: "The Medicare lymphedema benefit" },
      { type: "p", text: "Since January 1, 2024, Medicare has covered standard and custom-fitted gradient compression garments and wraps for the treatment of lymphedema, a benefit created by the Consolidated Appropriations Act, 2023 ([CGS fact sheet](https://cgsmedicare.com/jc/education/fact_sheets/lct.html)). Key points for suppliers:" },
      { type: "ul", items: [
        "Items are covered only for the treatment of lymphedema. Claims with a diagnosis the policy does not list are denied ([Noridian](https://med.noridianmedicare.com/web/jddme/dmepos/lymphedema-compression-treatment)).",
        "CMS allows three daytime garments per affected body part every six months ([CMS](https://www.cms.gov/medicare/payment/fee-schedules/durable-medical-equipment-prosthetic-devices-prosthetics-orthotics-supplies/lymphedema-compression-treatment-items)). Nighttime garments have separate limits.",
        "Fitting and measurement are included in the payment for the item.",
        "The supplier must be enrolled with Medicare as a DMEPOS supplier.",
        "Many of the codes require RT or LT modifiers, and the DME MACs revised the SC and G-modifier instructions for dates of service from January 1, 2026.",
      ] },
      { type: "p", text: "Compression stockings used as a secondary dressing over a venous stasis ulcer are billed under the surgical dressings benefit, not the lymphedema benefit. Before coding, decide which benefit applies." },
      { type: "h2", text: "What to verify before dispensing" },
      { type: "table", head: ["Check", "Why it matters"], rows: [
        ["Active coverage and plan type", "Medicare, Medicare Advantage, Medicaid and commercial plans have different rules"],
        ["DME benefit, deductible and coinsurance", "Tells the patient what they will owe"],
        ["Diagnosis on the order", "Coverage often depends on lymphedema or another specific diagnosis"],
        ["Garments already received", "Limits are per body part and period"],
        ["Prior authorization", "Some plans require it, especially for custom garments"],
        ["Contracted supplier rules", "Some plans pay only suppliers in their network"],
      ] },
      { type: "h2", text: "Commercial plans" },
      { type: "p", text: "Commercial and Medicaid plans do not always follow Medicare. Some cover compression garments for lymphedema only, some for a wider set of conditions, and some cover them only with prior authorization. Record the plan's answer, the date and a reference number for every check." },
      { type: "h2", text: "When the item is likely not covered" },
      { type: "p", text: "If verification shows an item is likely to be denied, tell the patient before delivery. For Medicare patients, that is when an Advance Beneficiary Notice may apply. Getting this right protects both the patient relationship and your ability to collect." },
      { type: "p", text: "Our [compression garment billing](/services/compression-garment-billing) and [insurance verification](/services/insurance-verification) services handle these checks for DME suppliers." },
    ],
  },
  {
    slug: "improve-clean-claim-rate",
    title: "How to improve your medical billing clean claim rate",
    metaTitle: "How to Improve Your Clean Claim Rate",
    description:
      "Practical steps to raise your clean claim rate: registration data, eligibility checks, coding review, claim scrubbing and monthly rejection review.",
    excerpt: "Where unclean claims come from, and the practical steps that stop them at the source.",
    category: "Revenue cycle",
    published: D,
    updated: D,
    services: ["medical-billing", "revenue-cycle-management"],
    body: [
      { type: "p", text: "A clean claim is one the payer accepts and processes on the first submission, without corrections or requests for more information. Every claim that is not clean costs staff time to rework and delays payment." },
      { type: "p", text: "Clean claim rate is easiest to improve by looking at where the errors start. Most start before anyone writes a code." },
      { type: "h2", text: "Measure it first" },
      { type: "p", text: "Count claims accepted on first submission and divide by all claims submitted in the period. Track rejections (stopped by the clearinghouse or payer front end) separately from denials (processed and not paid). They have different causes." },
      { type: "h2", text: "1. Get registration right" },
      { type: "p", text: "Name spelling, date of birth, member ID and the subscriber relationship are behind a large share of rejections. Scan insurance cards at every visit where you can, and confirm details with the patient." },
      { type: "h2", text: "2. Verify eligibility before the visit" },
      { type: "p", text: "Check coverage before the appointment, not after the claim is rejected. Re-check returning patients at the start of the plan year. Our [verification of benefits](/services/insurance-verification) guide lists what to confirm." },
      { type: "h2", text: "3. Track authorizations" },
      { type: "p", text: "Record approved codes, units and dates, and compare them with each claim. An authorization for the wrong code or dates counts as no authorization." },
      { type: "h2", text: "4. Code from the documentation" },
      { type: "p", text: "Codes, modifiers and units should be supported by the note or order. Time-based codes, such as psychotherapy codes, depend on the documented time." },
      { type: "h2", text: "5. Scrub every claim" },
      { type: "p", text: "Use the edits in your practice management system and clearinghouse, and add payer-specific edits for your top payers. A rejection that repeats is an edit you have not added yet." },
      { type: "h2", text: "6. Keep provider data current" },
      { type: "p", text: "Claims for providers who are not yet credentialed, or who are linked to the wrong location, are denied even when everything else is right. Coordinate billing with [credentialing](/services/provider-credentialing)." },
      { type: "h2", text: "7. Review rejections monthly" },
      { type: "p", text: "Group rejections and denials by reason and find the top five. Fix the step that causes each one. This monthly habit improves clean claim rate more than any single tool." },
      { type: "p", text: "Want a second opinion on your claims? Our [medical billing team](/services/medical-billing) can review a sample and show you where errors start." },
    ],
  },
  {
    slug: "behavioral-health-billing-challenges",
    title: "Behavioral health medical billing challenges",
    metaTitle: "Behavioral Health Billing Challenges (and Fixes)",
    description:
      "The billing problems mental health practices face most: carve-outs, time-based codes, authorizations, telehealth, credentialing and associates.",
    excerpt: "Carve-outs, time-based codes, authorizations, telehealth and credentialing: what makes mental health billing hard, and what helps.",
    category: "Behavioral health",
    published: D,
    updated: D,
    services: ["behavioral-health-billing", "provider-credentialing"],
    body: [
      { type: "p", text: "Behavioral health practices bill a short list of codes, yet many have high denial rates and long AR. The reasons are structural: who pays, how sessions are coded, and how clinicians are credentialed. Here are the challenges we see most, with a practical fix for each." },
      { type: "h2", text: "Carve-out payers" },
      { type: "p", text: "Many health plans hand their mental health benefit to a separate company. The card says one insurer, but claims must go to the behavioral health company. **Fix:** ask who manages the mental health benefit during verification, and record the claims address and payer ID." },
      { type: "h2", text: "Time-based psychotherapy codes" },
      { type: "p", text: "Psychotherapy codes are chosen by session time: 90832, 90834 and 90837 cover increasingly long sessions. Payers audit time-based codes against the note. **Fix:** record start and end times or total time in every note, and code from the documented time." },
      { type: "h2", text: "Authorizations and visit limits" },
      { type: "p", text: "Intensive outpatient and partial hospitalization programs, psychological testing and some outpatient plans require authorization or limit visits. **Fix:** track remaining visits and end dates, and request renewals before they lapse." },
      { type: "h2", text: "Telehealth rules" },
      { type: "p", text: "Telehealth claims need the place of service and modifiers each payer expects, and those differ between Medicare, Medicaid and commercial plans. **Fix:** keep a telehealth billing table by payer, and review it when payers update their policies." },
      { type: "h2", text: "Credentialing gaps" },
      { type: "p", text: "Claims for a clinician who is not yet loaded with a payer are denied as out of network. Commercial credentialing commonly takes 60 to 180 days. **Fix:** start credentialing 90 to 120 days before a new clinician's first day, and confirm the effective date before scheduling insured patients." },
      { type: "h2", text: "Pre-licensed clinicians" },
      { type: "p", text: "Most payers do not credential associate-level clinicians in their own name. Where a payer allows supervised billing, the claim goes out under the licensed supervisor and must follow that payer's rules. Medicare does not pay for services by pre-licensed trainees. **Fix:** check each payer's policy in writing before billing any associate's sessions." },
      { type: "h2", text: "A new Medicare opportunity" },
      { type: "p", text: "Since January 1, 2024, licensed mental health counselors and marriage and family therapists can enroll in Medicare and bill directly ([CMS](https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/marriage-family-therapists-mental-health-counselors)). Practices that add Medicare can reach patients they previously turned away." },
      { type: "p", text: "Our [behavioral health billing](/services/behavioral-health-billing) and [credentialing](/services/provider-credentialing) teams work together on these problems." },
    ],
  },
  {
    slug: "why-ar-follow-up-matters",
    title: "Why AR follow-up is important for healthcare providers",
    metaTitle: "Why AR Follow-up Matters for Healthcare Providers",
    description:
      "Why unpaid claims need active follow-up: filing and appeal deadlines, silent denials, underpayments and what a steady AR follow-up routine looks like.",
    excerpt: "Unpaid claims rarely fix themselves. What happens to AR without follow-up, and what a steady routine looks like.",
    category: "Revenue cycle",
    published: D,
    updated: D,
    services: ["ar-follow-up-denial-management", "revenue-cycle-management"],
    body: [
      { type: "p", text: "Accounts receivable is money you have earned and not yet collected. Some of it will arrive without effort. Much of it will not, and every unpaid claim moves toward a deadline after which it can no longer be collected." },
      { type: "h2", text: "What happens to claims nobody follows up" },
      { type: "ul", items: [
        "**Claims that never arrived.** A claim rejected at the clearinghouse or lost by the payer shows as unpaid, with no denial to prompt action.",
        "**Pending claims.** Payers pend claims while they wait for records or other insurance information, often without telling the provider.",
        "**Denials left unworked.** A denial that is not corrected or appealed in time becomes a write-off.",
        "**Underpayments.** A paid claim can still be paid below the contract rate.",
      ] },
      { type: "h2", text: "Deadlines that make follow-up urgent" },
      { type: "p", text: "Every payer sets a timely filing limit for first submissions and separate limits for corrections and appeals. For Medicare, a redetermination must be requested within 120 days of receiving the initial determination. Commercial plans set their own windows in their provider manuals and contracts." },
      { type: "h2", text: "What steady AR follow-up looks like" },
      { type: "ol", items: [
        "Run an aging report by payer each week.",
        "Work claims closest to a deadline and of highest value first.",
        "Check status in the payer portal, and call when the portal does not explain the delay.",
        "Record the reference number, what the payer needs and the next action on every account.",
        "Correct, resubmit or appeal, then set a date to check again.",
        "Review denial reasons monthly and fix the cause.",
      ] },
      { type: "h2", text: "Measures to watch" },
      { type: "table", head: ["Measure", "What it shows"], rows: [
        ["Days in AR", "How long it takes, on average, to collect"],
        ["AR over 90 days", "How much is ageing toward deadlines"],
        ["Denial rate by reason", "Which problems cost the most"],
        ["Follow-up touches per claim", "Whether claims are being worked or just waiting"],
      ] },
      { type: "p", text: "If your AR has grown beyond what your team can work, our [AR follow-up and denial management](/services/ar-follow-up-denial-management) team can start with the oldest, highest-value claims." },
    ],
  },
  {
    slug: "medical-billing-outsourcing-benefits",
    title: "How medical billing outsourcing helps US healthcare practices",
    metaTitle: "How Billing Outsourcing Helps US Practices",
    description:
      "What US practices gain and give up by outsourcing medical billing, including offshore teams, questions to ask and how to protect patient data.",
    excerpt: "The real trade-offs of outsourcing billing, including offshore teams, and the questions to ask before you sign.",
    category: "Revenue cycle",
    published: D,
    updated: D,
    services: ["medical-billing", "revenue-cycle-management"],
    body: [
      { type: "p", text: "Outsourcing medical billing means handing claims, payments and follow-up to a company that does it full time. For many small and mid-sized practices, and for DME suppliers, it is the most practical way to get experienced billing staff without hiring and training them." },
      { type: "h2", text: "What practices gain" },
      { type: "ul", items: [
        "**Coverage that does not depend on one person.** Billing continues when a staff member leaves or is on leave.",
        "**Specialty knowledge.** A team that bills behavioral health or DME every day knows the payer rules that trip up generalists.",
        "**Steady follow-up.** Denials and unpaid claims get worked on a schedule.",
        "**Reporting.** Regular numbers on collections, denials and AR.",
        "**Cost that scales.** You pay for billing work, not for a full in-house department.",
      ] },
      { type: "h2", text: "What practices give up" },
      { type: "p", text: "Outsourcing is not free of trade-offs. You depend on the vendor's responsiveness, and your staff still has to provide documentation, answer questions and approve write-offs. Choose a partner whose communication habits fit yours." },
      { type: "h2", text: "Offshore billing teams" },
      { type: "p", text: "Offshore billing companies, such as teams in India, can offer lower costs and work that continues outside US business hours. Ask how the team is trained on US payer rules, how they communicate with you, and how they protect patient data." },
      { type: "h2", text: "Questions to ask a billing company" },
      { type: "ol", items: [
        "Which specialties and payers do you bill most often?",
        "Will you sign a HIPAA business associate agreement?",
        "Do you work in our systems, or do we have to move data to yours?",
        "Who is our day-to-day contact, and how quickly do they respond?",
        "What reports do we get, and how often?",
        "How do you handle old AR from before you started?",
        "What is included in the service, and what is not?",
      ] },
      { type: "h2", text: "Protecting patient information" },
      { type: "p", text: "A billing company is a business associate under HIPAA. Work should happen in your practice management system and payer portals through individual user accounts, and patient information should never be sent by ordinary email." },
      { type: "p", text: "Grace Finovation Medical Billing is an offshore billing company in Coimbatore, India, serving US providers. See [our services](/services) or [contact us](/contact) for a free billing assessment." },
    ],
  },
];

export const POSTS: Post[] = [...BASE_POSTS, ...MORE_POSTS];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export function readingMinutes(post: Post) {
  const words = post.body
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : b.rows.flat().join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(3, Math.round(words / 220));
}
