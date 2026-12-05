import type { Service } from "./services";

/**
 * Additional service and specialty pages. Same writing rules as services.ts:
 * no invented statistics, guarantees or coverage promises; payer rules link to their source.
 */
export const MORE_SERVICES: Service[] = [
  // ---------------------------------------------------------------- Behavioral health specialties
  {
    slug: "mental-health-billing",
    group: "bh",
    name: "Mental health billing",
    serviceType: "Mental health billing services",
    metaTitle: "Mental Health Billing Services for Therapists",
    metaDescription:
      "Mental health billing for therapists, counselors, psychologists and LCSWs: benefits checks, psychotherapy coding, telehealth, claims, denials and AR follow-up.",
    h1: "Mental health billing services for therapists and counselors",
    lead:
      "Insurance billing for licensed therapists, counselors, social workers, psychologists and psychiatric practices, so clinicians can spend their time in session, not on hold with payers.",
    cardText: "Therapy, counseling and psychiatry claims for solo clinicians and group practices.",
    intro: [
      "Most mental health practices bill a short list of codes, yet many still lose revenue every month. A session coded at 53 minutes instead of the documented time, a claim sent to the medical plan when a behavioral health company manages the benefit, or a clinician whose credentialing is not finished can each turn a routine visit into a denial.",
      "We work as the billing office for licensed professional counselors (LPC, LMHC), marriage and family therapists (LMFT), clinical social workers (LCSW), psychologists and psychiatric practices. Our team checks benefits before the first session, codes each session from the note, sends clean claims and follows every unpaid claim to a result.",
    ],
    includesTitle: "What our mental health billing covers",
    includes: [
      { title: "Benefits verification", text: "Mental health copay or coinsurance, deductible, visit limits, telehealth coverage and the company that manages the benefit." },
      { title: "Psychotherapy coding", text: "Sessions coded by documented time (90832, 90834, 90837), with add-on codes such as interactive complexity (90785) when the note supports them." },
      { title: "Evaluations and testing", text: "Diagnostic evaluations (90791, 90792) and psychological testing, including the authorizations many plans require for testing." },
      { title: "Family and group therapy", text: "Family psychotherapy (90846, 90847) and group psychotherapy (90853) billed to each payer's rules." },
      { title: "Telehealth sessions", text: "Place of service and modifiers set for each payer, including POS 10 for sessions with the patient at home." },
      { title: "Claims, posting and patient balances", text: "Claims sent through your clearinghouse, ERAs posted and patient responsibility updated in your practice management system." },
      { title: "Denials and AR follow-up", text: "Carve-out misroutes, authorization denials and medical necessity requests worked until resolved." },
      { title: "Credentialing", text: "Insurance panel applications, CAQH maintenance and Medicare enrollment for counselors and MFTs." },
    ],
    challenges: [
      { title: "Behavioral health carve-outs", text: "The patient's card names one insurer while a separate behavioral health company processes mental health claims." },
      { title: "Time-based codes", text: "Psychotherapy codes depend on documented session time. A note that does not support the time billed is a denial or an audit risk." },
      { title: "Visit limits and reviews", text: "Some plans limit outpatient visits or ask for treatment reviews after a set number of sessions." },
      { title: "New clinicians", text: "Claims for a clinician who is not yet loaded with the payer are denied as out of network." },
    ],
    approach: [
      { title: "Verify before session one", text: "We confirm benefits and the correct payer before the first appointment, and re-check at the start of each plan year." },
      { title: "Code from the note", text: "We code from documented time and content, and ask the clinician when the note does not support the code." },
      { title: "Track visits and reviews", text: "Remaining visits and review dates are tracked so requests go in before they are needed." },
      { title: "Bill and credential together", text: "Our credentialing team works alongside billing so new clinicians are billable from their effective date." },
    ],
    benefits: [
      "Fewer denials from carve-outs and session coding",
      "Clinicians freed from insurance calls",
      "Telehealth billed correctly for each payer",
      "Credentialing and billing handled by one team",
    ],
    note: {
      title: "Medicare for counselors and marriage and family therapists",
      paragraphs: [
        "Since January 1, 2024, licensed mental health counselors and marriage and family therapists can enroll in Medicare Part B and bill directly for covered services. If you have been turning away Medicare patients, we can handle your enrollment and then bill your Medicare claims.",
      ],
      source: [{ label: "CMS: Marriage and family therapists and mental health counselors", href: "https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/marriage-family-therapists-mental-health-counselors" }],
    },
    faqs: [
      { q: "Do you bill for solo therapists?", a: "Yes. We work with solo clinicians as well as group practices. The process is the same: verification, coding, claims, posting and follow-up." },
      { q: "Can you bill for associate or pre-licensed clinicians?", a: "Where a payer allows supervised billing, we bill under the supervising clinician according to that payer's written policy. Many payers, and Medicare, do not pay for services by pre-licensed clinicians, so we check each payer first." },
      { q: "Which psychotherapy code should I use for a 50-minute session?", a: "Psychotherapy codes are chosen by documented time ranges. A 50-minute session usually falls under 90834, while 90837 is used for sessions of 53 minutes or more. Your note must support the time billed." },
      { q: "Do you work with my EHR?", a: "We work in the EHR and practice management system you already use. Tell us which one during the consultation." },
    ],
    related: ["behavioral-health-billing", "telehealth-billing", "provider-credentialing", "insurance-verification"],
    articles: ["insurance-credentialing-for-therapists", "behavioral-health-billing-challenges"],
  },
  {
    slug: "substance-use-disorder-billing",
    group: "bh",
    name: "Substance use disorder billing",
    serviceType: "Substance use disorder and addiction treatment billing",
    metaTitle: "Substance Use Disorder (SUD) Billing Services",
    metaDescription:
      "Billing for substance use disorder programs: IOP and PHP authorizations, level-of-care coding, per diem claims, utilization reviews, denials and AR.",
    h1: "Substance use disorder and addiction treatment billing",
    lead:
      "Billing for outpatient, intensive outpatient (IOP) and partial hospitalization (PHP) substance use disorder programs, from admission authorization to the final payment.",
    cardText: "IOP, PHP and outpatient SUD programs: authorizations, per diem claims and reviews.",
    intro: [
      "Substance use disorder (SUD) treatment is billed differently from office-based therapy. Programs bill per diem or per session codes, payers authorize a level of care for a set number of days, and continued stays depend on utilization reviews that must happen on time.",
      "Grace Finovation Medical Billing handles the revenue cycle for SUD and addiction treatment programs: benefits and authorization at admission, concurrent reviews, coding by level of care, claims and follow-up.",
    ],
    includesTitle: "What our SUD billing covers",
    includes: [
      { title: "Admission verification", text: "SUD benefits, level-of-care coverage, deductibles and out-of-pocket amounts checked before admission." },
      { title: "Authorizations and reviews", text: "Initial authorizations for IOP and PHP, and concurrent review dates tracked so continued stays are requested on time." },
      { title: "Level-of-care coding", text: "Codes, units and modifiers matched to the level of care and the payer's billing rules, for example H0015 for SUD intensive outpatient where the payer uses it." },
      { title: "Professional and facility claims", text: "Professional claims and, where the program bills as a facility, institutional claims with the revenue codes the payer requires." },
      { title: "Payment posting", text: "Per diem and per session payments posted and checked against authorized days." },
      { title: "Denials and appeals", text: "Authorization, level-of-care and medical necessity denials corrected or appealed." },
    ],
    challenges: [
      { title: "Authorization for every level", text: "Many payers require prior authorization for IOP and PHP, and limit the days approved at a time." },
      { title: "Codes differ by payer", text: "The same IOP day can be billed with an H-code for one payer and a different code or revenue code for another." },
      { title: "Unit and same-day rules", text: "Some Medicaid programs limit H0015 to one unit per day or restrict which services can be billed together." },
      { title: "Documentation of time", text: "Per diem and hourly services depend on documented hours of treatment." },
    ],
    approach: [
      { title: "Authorization calendar", text: "Every patient's approved days and review dates are tracked on one calendar." },
      { title: "Payer billing grid", text: "We build a grid of codes, modifiers and revenue codes for each payer you bill." },
      { title: "Daily census check", text: "Attendance and hours are matched to authorized days before claims are sent." },
      { title: "Fast follow-up", text: "Denials are worked quickly because appeal windows for higher levels of care are short." },
    ],
    benefits: [
      "Fewer gaps in authorized days",
      "Claims coded to each payer's SUD rules",
      "Clear view of collections by level of care",
      "Less administrative load on clinical staff",
    ],
    faqs: [
      { q: "Do you bill for detox or residential programs?", a: "Tell us about your levels of care during the consultation. We focus on outpatient, IOP and PHP programs and will be clear about what we can and cannot support." },
      { q: "Do you handle utilization reviews?", a: "We track review dates and prepare the billing side of each request. Clinical reviews are completed by your clinical staff, and we make sure the result is recorded and matched to claims." },
      { q: "Do you bill Medicaid managed care plans?", a: "Yes. Each state Medicaid program and managed care plan sets its own SUD codes and limits, so we build your billing setup from their manuals." },
    ],
    related: ["behavioral-health-billing", "prior-authorization", "mental-health-billing", "ar-follow-up-denial-management"],
    articles: ["sud-iop-php-billing-basics", "behavioral-health-billing-challenges"],
  },
  {
    slug: "telehealth-billing",
    group: "bh",
    name: "Telehealth billing",
    serviceType: "Telehealth billing services",
    metaTitle: "Telehealth Billing Services for Behavioral Health",
    metaDescription:
      "Telehealth billing for therapists and practices: place of service 02 and 10, modifiers 95 and 93, payer telehealth policies, verification, claims and denials.",
    h1: "Telehealth billing for behavioral health and medical practices",
    lead:
      "We bill video and audio-only sessions with the place of service, modifiers and documentation each payer expects, and we keep your setup current as telehealth rules change.",
    cardText: "Video and audio-only visits billed with the right place of service and modifiers.",
    intro: [
      "Telehealth billing is not one rule. Medicare, Medicaid programs and commercial plans each decide which services they cover by telehealth, which place of service code to use, which modifier to add and when audio-only visits are allowed. Rules for behavioral health telehealth have also changed several times since 2020.",
      "Our team keeps a telehealth billing table for each payer you bill, applies it to every claim and updates it when payers change their policies.",
    ],
    includesTitle: "What our telehealth billing covers",
    includes: [
      { title: "Telehealth benefit checks", text: "Whether the patient's plan covers the service by video or audio only, and at what cost share." },
      { title: "Place of service", text: "POS 10 when the patient is at home and POS 02 when the patient is somewhere else, or the payer's own instruction." },
      { title: "Modifiers", text: "Modifier 95 for audio and video, 93 for audio-only where allowed, and payer-specific alternatives." },
      { title: "Documentation checks", text: "Patient location, consent and modality recorded in the note where the payer requires them." },
      { title: "Claims and follow-up", text: "Clean claims, payment posting and follow-up on telehealth denials." },
    ],
    challenges: [
      { title: "Rules that keep changing", text: "Medicare telehealth rules have been extended and revised repeatedly, and commercial plans update their own policies." },
      { title: "Different rules per payer", text: "The same session may need different place of service codes or modifiers for different payers." },
      { title: "Audio-only limits", text: "Audio-only visits are covered for some services and some payers only." },
      { title: "In-person visit requirements", text: "Medicare has a statutory in-person visit requirement for mental health telehealth in the home, whose start has been delayed by law. Practices need to watch its status." },
    ],
    approach: [
      { title: "Payer telehealth table", text: "One reference table per payer for codes, place of service and modifiers." },
      { title: "Policy monitoring", text: "We watch CMS and payer updates and change your setup when they change." },
      { title: "Note checks", text: "We flag notes missing the location or modality before the claim is sent." },
      { title: "Denial trends", text: "Telehealth denials are tracked separately so policy changes are caught early." },
    ],
    benefits: [
      "Telehealth claims coded to current rules",
      "Fewer place of service and modifier denials",
      "One less policy area for your staff to track",
      "Steady follow-up on unpaid telehealth claims",
    ],
    note: {
      title: "Medicare behavioral health telehealth at a glance",
      paragraphs: [
        "Medicare permanently removed geographic and place of service restrictions for behavioral health telehealth, so patients can receive these services in their homes. CMS publishes a telehealth FAQ that explains the current status of the in-person visit requirement; we check it before relying on any date.",
      ],
      table: {
        head: ["Situation", "Typical Medicare coding"],
        rows: [
          ["Patient at home, audio and video", "POS 10 with modifier 95"],
          ["Patient not at home, audio and video", "POS 02 with modifier 95"],
          ["Audio-only mental health service, where allowed", "Modifier 93"],
        ],
      },
      source: [
        { label: "CMS: Telehealth FAQ (updated October 2026)", href: "https://www.cms.gov/files/document/telehealth-faq-updated-10-09-2026.pdf" },
        { label: "CMS MLN: Telehealth and remote patient monitoring", href: "https://www.cms.gov/files/document/mln901705-telehealth-remote-monitoring.pdf" },
      ],
    },
    faqs: [
      { q: "Should I use POS 02 or POS 10?", a: "For Medicare, POS 10 is used when the patient is at home and POS 02 when the patient is somewhere else. Commercial plans and Medicaid programs may set different rules, so we follow each payer's written policy." },
      { q: "Do commercial plans pay telehealth the same as in-person visits?", a: "It depends on the plan and on state law. We check the plan's telehealth benefit during verification." },
      { q: "Can I bill audio-only sessions?", a: "Some payers cover audio-only visits for certain services, especially mental health services, and others do not. We check before you schedule audio-only visits." },
    ],
    related: ["mental-health-billing", "behavioral-health-billing", "insurance-verification", "medical-coding"],
    articles: ["telehealth-billing-behavioral-health", "behavioral-health-billing-challenges"],
  },

  // ---------------------------------------------------------------- Core revenue cycle services
  {
    slug: "prior-authorization",
    group: "core",
    name: "Prior authorization",
    serviceType: "Prior authorization management",
    metaTitle: "Prior Authorization Services for Practices & DME",
    metaDescription:
      "Prior authorization management for DME suppliers and practices: requirement checks, request submission, payer follow-up, approval tracking and UTNs on claims.",
    h1: "Prior authorization services for practices and DME suppliers",
    lead:
      "We find out which services and items need approval, submit the requests, follow up with payers and track every approval so claims match what was authorized.",
    cardText: "Requirement checks, requests, follow-up and approval tracking matched to claims.",
    intro: [
      "A missing or mismatched authorization is one of the most expensive denials, because the service has already been delivered. Authorizations also expire, cap visits or units, and apply to specific codes.",
      "Our authorization team checks requirements at scheduling or order intake, prepares and submits requests with the supporting records, follows up until a decision arrives and records the approved codes, units and dates for billing.",
    ],
    includesTitle: "What our prior authorization service covers",
    includes: [
      { title: "Requirement checks", text: "Whether the payer requires authorization for the service or item, and through which portal or form." },
      { title: "Request preparation", text: "Orders, notes and forms gathered from your team and submitted with the request." },
      { title: "Payer follow-up", text: "Status checks and calls until the payer makes a decision." },
      { title: "Approval tracking", text: "Approved codes, units, visits and date ranges recorded and shared with your schedulers." },
      { title: "Renewals", text: "Extensions and new requests submitted before current approvals run out." },
      { title: "Claim matching", text: "Authorization numbers, including Medicare UTNs for DME, added to claims and checked against the approval." },
    ],
    challenges: [
      { title: "Rules differ by payer and item", text: "One plan requires authorization for a service that another plan does not." },
      { title: "Approvals with limits", text: "Approvals cover set codes, units and dates; anything outside them is unauthorized." },
      { title: "Medicare DME lists change", text: "CMS adds items to its Required Prior Authorization List over time, for example pneumatic compression devices and certain orthoses in 2026." },
      { title: "Staff time", text: "Authorization calls and portal work can take hours of front-office time every week." },
    ],
    approach: [
      { title: "Check at intake", text: "Requirements are checked when the visit is scheduled or the order arrives." },
      { title: "Complete requests", text: "Requests go in with the records the payer will ask for, to avoid delays." },
      { title: "One tracker", text: "All open requests and active approvals are tracked in one place." },
      { title: "Approval-to-claim check", text: "Every claim is compared with its approval before it is sent." },
    ],
    benefits: [
      "Fewer authorization denials",
      "Less front-office time on payer calls",
      "Approvals renewed before they lapse",
      "Claims that match what was approved",
    ],
    note: {
      title: "Medicare DMEPOS prior authorization",
      paragraphs: [
        "For items on the Medicare Required Prior Authorization List, the DME MAC reviews the supplier's request and issues a unique tracking number (UTN). If a required request was not submitted, the DME MAC denies the claim; if a UTN exists but is left off the claim, the claim is returned for correction.",
      ],
      source: [
        { label: "CMS: Prior authorization process for certain DMEPOS items", href: "https://www.cms.gov/Research-Statistics-Data-and-Systems/Monitoring-Programs/Medicare-FFS-Compliance-Programs/DMEPOS/Prior-Authorization-Process-for-Certain-Durable-Medical-Equipment-Prosthetic-Orthotics-Supplies-Items.html" },
        { label: "CMS: Required Prior Authorization List", href: "https://www.cms.gov/Research-Statistics-Data-and-Systems/Monitoring-Programs/Medicare-FFS-Compliance-Programs/DMEPOS/Downloads/DMEPOS_PA_Required-Prior-Authorization-List.pdf" },
      ],
    },
    faqs: [
      { q: "Can you handle authorizations without doing our billing?", a: "Yes. Prior authorization can be a standalone service." },
      { q: "How do you get the clinical records?", a: "Through your EHR or the secure channel we agree with you. We never ask for records by ordinary email." },
      { q: "What happens if a request is denied?", a: "We tell you the reason, help gather what is missing, and resubmit or request a peer-to-peer review through your provider where the payer allows it." },
    ],
    related: ["dme-billing", "insurance-verification", "substance-use-disorder-billing", "ar-follow-up-denial-management"],
    articles: ["dme-prior-authorization-guide", "common-dme-billing-denials"],
  },
  {
    slug: "medical-coding",
    group: "core",
    name: "Medical coding",
    serviceType: "Medical coding services",
    metaTitle: "Medical Coding Services: CPT, HCPCS & ICD-10",
    metaDescription:
      "Medical coding for behavioral health, DME and medical practices: CPT, HCPCS and ICD-10-CM codes and modifiers assigned from documentation.",
    h1: "Medical coding services for practices and suppliers",
    lead:
      "Accurate CPT, HCPCS and ICD-10-CM codes and modifiers, assigned from the documentation and checked against payer policy before the claim is sent.",
    cardText: "CPT, HCPCS and ICD-10 codes and modifiers assigned from the record.",
    intro: [
      "Coding turns a visit or delivery into a claim a payer can process. A code that the documentation does not support is a denial today and an audit risk later; a missing modifier or diagnosis can stop payment on an otherwise correct claim.",
      "Our coders assign codes from your notes and orders, follow the payer's policy for the service or item, and send questions back to your clinicians when the documentation is unclear.",
    ],
    includesTitle: "What our coding service covers",
    includes: [
      { title: "Professional coding", text: "CPT codes for evaluation, psychotherapy and other services, with modifiers." },
      { title: "HCPCS Level II coding", text: "DME, prosthetics, orthotics and supplies coded to the item, including side and rental or purchase modifiers." },
      { title: "Diagnosis coding", text: "ICD-10-CM codes to the highest specificity the record supports." },
      { title: "Policy checks", text: "Codes checked against the payer's coverage policy and coding articles." },
      { title: "Coding reviews", text: "Sample reviews of past claims to find patterns that cause denials or overcoding risk." },
      { title: "Clinician queries", text: "Clear questions to providers when a note does not support a code." },
    ],
    challenges: [
      { title: "Documentation gaps", text: "Notes that leave out time, side, diagnosis detail or medical necessity." },
      { title: "Policy-specific rules", text: "Medicare DME policies, for example, set coding guidelines that go beyond the code description." },
      { title: "Annual code changes", text: "CPT, HCPCS and ICD-10-CM codes are updated every year." },
      { title: "Under- and overcoding", text: "Both cost money: one in lost revenue, the other in audit risk." },
    ],
    approach: [
      { title: "Code to the record", text: "Codes are assigned only from what the documentation supports." },
      { title: "Read the policy", text: "For DME and specialty services, we read the payer's policy article, not just the code book." },
      { title: "Annual updates", text: "Code set changes are applied to your setup each year." },
      { title: "Feedback loop", text: "Repeated documentation gaps are shared with your providers with examples." },
    ],
    benefits: [
      "Codes your documentation supports",
      "Fewer coding-related denials",
      "Lower audit risk",
      "Clear feedback for providers",
    ],
    faqs: [
      { q: "Do you code from our EHR?", a: "Yes. Our coders work in your EHR or practice management system with individual user accounts." },
      { q: "Can you review our past coding?", a: "Yes. A coding review of a sample of past claims shows patterns that cause denials or risk." },
      { q: "Do you code DME and garment claims?", a: "Yes. HCPCS Level II coding for DME, mastectomy products and compression garments is a core part of our work." },
    ],
    related: ["medical-billing", "dme-billing", "mental-health-billing", "revenue-cycle-management"],
    articles: ["improve-clean-claim-rate", "what-is-dme-medical-billing"],
  },
  {
    slug: "payment-posting",
    group: "core",
    name: "Payment posting",
    serviceType: "Payment posting and reconciliation",
    metaTitle: "Payment Posting & ERA Reconciliation Services",
    metaDescription:
      "Payment posting for US practices and DME suppliers: ERA and EOB posting, adjustments, patient responsibility, secondary claims, underpayment and denial flags.",
    h1: "Payment posting and reconciliation",
    lead:
      "Every payment, adjustment and denial posted accurately and on time, so your AR shows what is really owed and nothing slips through.",
    cardText: "ERA and EOB posting, adjustments, secondary claims and underpayment flags.",
    intro: [
      "Payment posting is where the revenue cycle either confirms it worked or shows where it did not. Posting a denial as a zero payment, or writing off a balance that should have gone to a secondary payer, hides money you are owed.",
      "Our posting team posts electronic remittances (ERA 835) and paper EOBs, reconciles them with bank deposits, moves balances to secondary payers or patients, and flags denials and underpayments for follow-up.",
    ],
    includesTitle: "What our payment posting covers",
    includes: [
      { title: "ERA posting", text: "Electronic remittances posted with the adjustment and remark codes kept on each line." },
      { title: "Paper EOB posting", text: "Manual posting for payers that do not send ERAs." },
      { title: "Patient payments", text: "Copays and patient payments posted to the right visits." },
      { title: "Secondary claims", text: "Balances moved to secondary payers and claims sent with the primary payment details." },
      { title: "Deposit reconciliation", text: "Posted totals matched with bank deposits." },
      { title: "Denial and underpayment flags", text: "Zero-pay lines and payments below the expected amount sent to follow-up." },
    ],
    challenges: [
      { title: "Hidden denials", text: "Denials posted as adjustments disappear from AR without anyone working them." },
      { title: "Missed secondaries", text: "Balances written off instead of billed to a secondary payer." },
      { title: "Unmatched deposits", text: "Payments that cannot be matched to claims sit unapplied." },
      { title: "Backlogs", text: "Posting that falls behind makes AR reports unreliable." },
    ],
    approach: [
      { title: "Post daily", text: "Remittances are posted as they arrive." },
      { title: "Keep the codes", text: "Adjustment and remark codes are kept on every line so denials can be analyzed." },
      { title: "Reconcile", text: "Posting totals are matched with deposits." },
      { title: "Route exceptions", text: "Denials, underpayments and credits go to the right person the same day." },
    ],
    benefits: [
      "AR you can trust",
      "No denials hidden as adjustments",
      "Secondary balances billed",
      "Underpayments caught",
    ],
    faqs: [
      { q: "Can you post payments only?", a: "Yes. Payment posting can be a standalone service, although it works best with AR follow-up." },
      { q: "Do you handle patient refunds and credit balances?", a: "We identify credit balances and prepare them for your approval according to your refund policy." },
      { q: "How quickly are payments posted?", a: "We post remittances daily and agree a posting turnaround with you at the start." },
    ],
    related: ["ar-follow-up-denial-management", "medical-billing", "revenue-cycle-management", "dme-billing"],
    articles: ["understanding-denial-codes", "why-ar-follow-up-matters"],
  },
  {
    slug: "claims-submission",
    group: "core",
    name: "Claim submission",
    serviceType: "Charge entry and clean claim submission",
    metaTitle: "Charge Entry & Clean Claim Submission Services",
    metaDescription:
      "Charge entry and clean claim submission: demographic and insurance checks, claim scrubbing, payer edits, electronic submission and same-cycle rejection fixes.",
    h1: "Charge entry and clean claim submission",
    lead:
      "Charges entered promptly, claims scrubbed against payer edits and rejections fixed in the same cycle, so more claims are paid on the first submission.",
    cardText: "Charges entered, claims scrubbed and sent, rejections fixed the same cycle.",
    intro: [
      "A clean claim is accepted and processed on its first submission. Most claims that are not clean fail for simple reasons: a wrong member ID, a missing modifier, a diagnosis that does not support the service or a provider not linked to the right location.",
      "Our claims team enters charges from your encounters and orders, checks each claim against clearinghouse and payer edits, sends claims electronically and fixes rejections as soon as they come back.",
    ],
    includesTitle: "What our claim submission service covers",
    includes: [
      { title: "Charge entry", text: "Charges, codes, units and dates entered from encounters, superbills or delivery records." },
      { title: "Demographic and insurance checks", text: "Patient and subscriber details matched to the eligibility response." },
      { title: "Claim scrubbing", text: "Claims checked against clearinghouse edits and payer-specific rules." },
      { title: "Electronic submission", text: "837P and, where needed, 837I claims sent through your clearinghouse." },
      { title: "Rejection management", text: "Clearinghouse and payer front-end rejections corrected and resent." },
      { title: "Acknowledgement tracking", text: "Payer acceptance reports checked so no claim is lost." },
    ],
    challenges: [
      { title: "Front-end rejections", text: "Claims rejected before the payer processes them do not show as denials and are easy to miss." },
      { title: "Late charges", text: "Charges entered late push claims toward filing limits." },
      { title: "Payer-specific edits", text: "Each payer has its own requirements beyond standard edits." },
      { title: "Provider data", text: "Claims fail when the billing or rendering provider is not set up correctly with the payer." },
    ],
    approach: [
      { title: "Daily entry", text: "Charges are entered every working day." },
      { title: "Custom edits", text: "Repeated rejections become new edits in your scrubber." },
      { title: "Acceptance checks", text: "Every batch is checked for payer acceptance." },
      { title: "Same-cycle fixes", text: "Rejections are corrected before the next submission." },
    ],
    benefits: [
      "More claims paid on first submission",
      "No claims lost between clearinghouse and payer",
      "Charges billed promptly",
      "Fewer repeat errors",
    ],
    faqs: [
      { q: "What is a good first-pass acceptance rate?", a: "It varies by specialty and payer mix. We measure your starting rate and report how it changes." },
      { q: "Do you use our clearinghouse?", a: "Yes. We work with the clearinghouse connected to your practice management system." },
      { q: "Can you submit paper claims?", a: "Where a payer requires paper claims, we prepare them for printing and mailing by your office or an agreed mail service." },
    ],
    related: ["medical-billing", "medical-coding", "insurance-verification", "payment-posting"],
    articles: ["improve-clean-claim-rate", "understanding-denial-codes"],
  },
];
