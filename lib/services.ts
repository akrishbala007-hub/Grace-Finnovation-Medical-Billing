/**
 * Service landing page content. Each entry renders at /services/[slug]
 * with its own title, description, headings, FAQs and structured data.
 *
 * Writing rules for this file: plain, specific language; no invented
 * statistics, guarantees or payer-coverage promises. Payer rules change,
 * so payer-specific statements cite the policy they come from.
 */

export type Item = { title: string; text: string };
export type ServiceGroup = "dme" | "core";

export type Service = {
  slug: string;
  group: ServiceGroup;
  /** Short name used in navigation and cards. */
  name: string;
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  cardText: string;
  intro: string[];
  includesTitle: string;
  includes: Item[];
  challenges: Item[];
  approach: Item[];
  benefits: string[];
  note?: { title: string; paragraphs: string[]; table?: { head: string[]; rows: string[][] }; source?: { label: string; href: string }[] };
  faqs: { q: string; a: string }[];
  related: string[];
  articles: string[];
};

export const SERVICES: Service[] = [
  // ---------------------------------------------------------------- DME
  {
    slug: "dme-billing",
    group: "dme",
    name: "DME billing",
    serviceType: "Durable medical equipment (DME) billing",
    metaTitle: "DME Medical Billing Services for DME Suppliers",
    metaDescription:
      "DME billing for US suppliers: eligibility checks, prior authorizations, HCPCS and modifier review, claims, denial management and AR follow-up.",
    h1: "DME medical billing services for durable medical equipment suppliers",
    lead:
      "We bill Medicare, Medicaid and commercial payers for DME and DMEPOS suppliers, from the order and documentation check to the final payment posting.",
    cardText: "Claim submission, HCPCS and modifier review, prior authorizations, denials and AR for DMEPOS suppliers.",
    intro: [
      "DME claims fail for reasons that rarely show up in other specialties. A missing written order, a wrong rental or purchase modifier, a quantity above the payer's limit or an item delivered before an authorization came back can each stop payment. Most of these problems can be caught before the claim is sent.",
      "Grace Finovation Medical Billing works as the billing office for DME suppliers. We check each order against the payer's documentation and coding rules, submit clean claims, post payments and work every denial and unpaid claim until it is resolved or closed for a documented reason.",
    ],
    includesTitle: "What our DME billing service covers",
    includes: [
      { title: "Order and documentation review", text: "We confirm the written order, the treating practitioner's details, medical records the policy requires and proof of delivery before the claim goes out." },
      { title: "Insurance eligibility verification", text: "Coverage, plan type, DME benefits, deductibles, network status and whether the payer wants a contracted supplier." },
      { title: "Prior authorization tracking", text: "We submit or track authorization requests, record approved units and dates, and flag items that must wait for approval." },
      { title: "HCPCS coding support", text: "We match each item to the HCPCS Level II code and modifiers that describe it, including RT and LT, rental or purchase and policy modifiers." },
      { title: "Claim submission", text: "Electronic claims to DME MACs, Medicaid and commercial payers through your clearinghouse, with rejections fixed the same cycle." },
      { title: "Rejection and denial management", text: "We sort front-end rejections from payer denials, correct and resubmit what can be corrected, and appeal what should be appealed." },
      { title: "Payment posting", text: "ERA and EOB posting, contractual adjustments, patient responsibility and underpayment flags." },
      { title: "AR follow-up", text: "Aged claims are worked by payer and age bucket, with call notes and next actions recorded on each account." },
      { title: "Compliance checks", text: "Spot checks on documentation, frequency limits and modifier use so that what you bill matches what you can support in an audit." },
    ],
    challenges: [
      { title: "Documentation that does not match the policy", text: "Medicare DME policies list what the medical record must show. A claim can be denied even when the item was needed, because the record does not say so." },
      { title: "Rental, purchase and frequency rules", text: "Capped rentals, replacement intervals and quantity limits differ by item and by payer, and they are easy to exceed by accident." },
      { title: "Authorizations that expire or do not match", text: "An authorization for the wrong code, the wrong quantity or the wrong dates is treated as no authorization." },
      { title: "Commercial payers with their own rules", text: "Many commercial plans set their own DME fee schedules, contracted-supplier lists and documentation forms." },
    ],
    approach: [
      { title: "Check before you dispense", text: "Eligibility, network status and authorization needs are confirmed before delivery where your workflow allows it." },
      { title: "Code to the policy", text: "We read the payer's policy article for the item, not just the code description, before assigning modifiers." },
      { title: "Work denials by cause", text: "Denials are grouped by reason code so a repeated problem gets fixed at the source, not one claim at a time." },
      { title: "Report what matters", text: "A regular report shows claims billed, collected, denied and aging, by payer, so you can see where money is waiting." },
    ],
    benefits: [
      "Fewer denials caused by missing orders, modifiers or authorizations",
      "Faster follow-up on aged DME claims",
      "Clear view of collections and AR by payer",
      "Billing staff who know DMEPOS rules, without hiring in-house",
    ],
    faqs: [
      { q: "Which payers do you bill for DME suppliers?", a: "We bill Medicare DME MACs, state Medicaid programs and Medicaid managed care plans, Medicare Advantage plans and commercial insurers, using the payer portals and clearinghouse your business already has." },
      { q: "Do you handle mastectomy and compression garment claims?", a: "Yes. These are specialty areas for us. See our pages on mastectomy garment billing and compression garment billing for the details we check on those claims." },
      { q: "Can you help with Medicare DMEPOS enrollment and accreditation?", a: "We can prepare and track enrollment applications and payer credentialing, and keep revalidation and recredentialing dates on a calendar. Accreditation surveys are done by your accrediting organization, but we can help you keep the billing documents they ask for in order." },
      { q: "Do you need access to our software?", a: "We work inside your billing software, clearinghouse and payer portals with user accounts you create for our team. That keeps patient information in your systems." },
      { q: "How do you price DME billing?", a: "Pricing depends on claim volume, payer mix and the services you need. Contact us for a quote after a short review of your current billing." },
    ],
    related: ["mastectomy-billing", "compression-garment-billing", "insurance-verification", "ar-follow-up-denial-management"],
    articles: ["what-is-dme-medical-billing", "common-dme-billing-denials"],
  },
  {
    slug: "mastectomy-billing",
    group: "dme",
    name: "Mastectomy garment billing",
    serviceType: "Mastectomy garment and breast prosthesis billing",
    metaTitle: "Mastectomy Bra & Breast Prosthesis Billing",
    metaDescription:
      "Billing for mastectomy bras, breast prostheses and camisoles: eligibility, L-codes and RT/LT modifiers, documentation review, claims and denials.",
    h1: "Mastectomy garment billing for post-mastectomy suppliers and boutiques",
    lead:
      "We bill mastectomy bras, breast forms, post-surgical camisoles and related supplies for boutiques and DME suppliers, so fitters can spend their time with patients.",
    cardText: "Mastectomy bras, breast prostheses and camisoles, billed with the right L-codes, side modifiers and records.",
    intro: [
      "Post-mastectomy products are a small group of HCPCS codes with detailed rules. Medicare, for example, requires the RT or LT modifier on breast prosthesis codes, a diagnosis code on every claim, and a medical record that shows the mastectomy. Commercial plans add their own limits on how many bras or forms a patient can receive in a year.",
      "CMS has reported a 25% improper payment rate for breast prostheses in its 2024 supplemental improper payment data. Most improper payments come from documentation and coding problems, not from fraud. We help boutiques get these claims right the first time and resolve the ones that are denied.",
    ],
    includesTitle: "What we handle for mastectomy suppliers",
    includes: [
      { title: "Mastectomy bra billing", text: "Bras with pockets for a breast form, and bras with an integrated form, billed with the code that matches the product." },
      { title: "Breast prosthesis billing", text: "Silicone, non-silicone, adhesive and custom breast forms, with side modifiers and replacement history checked." },
      { title: "Post-mastectomy garments", text: "Camisoles with a mastectomy form for the post-operative period, and related supplies such as adhesive skin supports." },
      { title: "Insurance eligibility verification", text: "Coverage, benefit limits, deductible and whether the plan uses contracted suppliers, checked before the fitting where possible." },
      { title: "Documentation review", text: "Written order, mastectomy history in the record, diagnosis code and proof of delivery, matched against the payer's rules." },
      { title: "Claim submission and follow-up", text: "Clean claims to Medicare, Medicaid and commercial payers, then follow-up on every unpaid line." },
      { title: "Denial resolution", text: "Corrections, reopenings and appeals, with the reason for each denial recorded so it does not repeat." },
    ],
    challenges: [
      { title: "Replacement and quantity limits", text: "Limits differ by payer and product. Aetna's policy, for example, allows up to six mastectomy bra replacements every 12 months. Other plans set different numbers." },
      { title: "Upgrades that cannot be billed", text: "Noridian notes that mastectomy bras cannot be billed as an upgrade, because the codes are not tied to fabric, style or cost." },
      { title: "Missing side modifiers or diagnosis", text: "A prosthesis claim without RT or LT, or without a diagnosis that supports coverage, is denied by Medicare." },
      { title: "Camisole timing", text: "Medicare covers the post-mastectomy camisole in the post-operative period or as an alternative to a bra and breast form, which affects what else can be billed." },
    ],
    approach: [
      { title: "Product-to-code mapping", text: "We map your catalogue to HCPCS codes once, so each fitting is billed the same way every time." },
      { title: "Payer limit tracking", text: "We keep each patient's replacement history and check it against the payer's limit before billing." },
      { title: "Clean records", text: "We tell your fitters exactly which documents are missing before a claim is sent, not after it is denied." },
      { title: "Steady follow-up", text: "Unpaid claims are worked by age and payer until they are paid, appealed or closed." },
    ],
    benefits: [
      "Claims that match the Medicare external breast prosthesis policy",
      "Fewer denials for side modifiers, diagnosis and frequency",
      "Billing support that understands a boutique's workflow",
      "More time for fittings and patients",
    ],
    note: {
      title: "Common HCPCS codes for post-mastectomy products",
      paragraphs: [
        "These are the codes most mastectomy boutiques bill. Coverage, limits and documentation rules vary by payer, so we verify each plan before billing.",
      ],
      table: {
        head: ["HCPCS", "Description (short)"],
        rows: [
          ["L8000", "Mastectomy bra without integrated breast form"],
          ["L8001 / L8002", "Mastectomy bra with integrated breast form, unilateral or bilateral"],
          ["L8015", "External breast prosthesis garment (camisole) with mastectomy form"],
          ["L8020", "Breast prosthesis, mastectomy form (non-silicone)"],
          ["L8030", "Breast prosthesis, silicone or equal, without integral adhesive"],
          ["L8031", "Breast prosthesis, silicone or equal, with integral adhesive"],
          ["L8032", "Nipple prosthesis"],
          ["L8035", "Custom breast prosthesis"],
          ["A4280", "Adhesive skin support for an external breast prosthesis"],
        ],
      },
      source: [
        { label: "CMS: External Breast Prostheses policy article A52478", href: "https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleId=52478" },
        { label: "CMS MLN: Breast prostheses compliance tips", href: "https://www.cms.gov/training-education/medicare-learning-networkr-mln/compliance/medicare-provider-compliance-tips/breast-prostheses" },
      ],
    },
    faqs: [
      { q: "Do you bill mastectomy products for boutiques that are not large DME companies?", a: "Yes. Our process is built for small boutiques with certified fitters as well as larger DME suppliers, and we work in the systems you already use." },
      { q: "How often can a patient get a new mastectomy bra or breast form?", a: "It depends on the payer and the product. Medicare and commercial plans each set replacement rules, so we check the patient's plan and history before each order is billed." },
      { q: "Can you bill an upgraded or designer mastectomy bra?", a: "Payers pay the code, not the brand or style. For Medicare, Noridian advises that mastectomy bras cannot be billed as an upgrade. We tell you before the fitting if part of the cost will be the patient's responsibility." },
      { q: "Do you also bill compression sleeves for breast cancer-related lymphedema?", a: "Yes. Lymphedema garments follow a different policy and codes. See our compression garment billing page." },
    ],
    related: ["compression-garment-billing", "dme-billing", "insurance-verification", "provider-credentialing"],
    articles: ["mastectomy-bra-billing-guide", "common-dme-billing-denials"],
  },
  {
    slug: "compression-garment-billing",
    group: "dme",
    name: "Compression garment billing",
    serviceType: "Compression garment and lymphedema garment billing",
    metaTitle: "Compression & Lymphedema Garment Billing",
    metaDescription:
      "Compression garment billing: lymphedema garments, stockings and wraps, HCPCS and modifier review, insurance verification, claims and denials.",
    h1: "Compression garment billing for lymphedema and DME suppliers",
    lead:
      "We bill compression stockings, sleeves, gauntlets, wraps and custom lymphedema garments, and we check coverage and coding before each order is billed.",
    cardText: "Lymphedema garments, stockings and wraps billed under the right benefit, codes and modifiers.",
    intro: [
      "Since January 1, 2024, Medicare has covered standard and custom-fitted gradient compression garments and wraps for the treatment of lymphedema, under a benefit created by the Consolidated Appropriations Act, 2023. The benefit brought new HCPCS codes, frequency limits and modifier rules, and commercial payers have their own policies alongside it.",
      "Compression claims are denied when the diagnosis does not support the benefit, when a side modifier is missing, or when a patient has already received the allowed number of garments. Grace Finovation Medical Billing checks these points before the claim is sent and follows up until it is paid.",
    ],
    includesTitle: "What our compression garment billing covers",
    includes: [
      { title: "Compression stockings", text: "Standard and custom gradient compression stockings, billed by length, pressure and whether they are custom made." },
      { title: "Compression garments and sleeves", text: "Arm sleeves, gauntlets, gloves, and garments for the trunk, head or neck, daytime and nighttime." },
      { title: "Lymphedema garment billing", text: "Claims under Medicare's lymphedema compression treatment items benefit and the matching commercial and Medicaid policies." },
      { title: "HCPCS and modifier review", text: "Codes and modifiers checked against the current DME MAC billing article, including RT and LT and the policy modifiers Medicare requires." },
      { title: "Insurance verification", text: "Benefits, deductible, garment limits and contracted-supplier rules confirmed for each patient." },
      { title: "Prior authorization tracking", text: "Requests and approvals tracked for plans that require authorization for custom or high-cost garments." },
      { title: "Claim submission", text: "Clean claims to DME MACs, Medicaid and commercial payers, including narratives for not-otherwise-classified codes." },
      { title: "Payment follow-up and denials", text: "Every unpaid or denied line is worked, corrected or appealed." },
    ],
    challenges: [
      { title: "Diagnosis must match the benefit", text: "Noridian states that Medicare covers lymphedema compression treatment items only for the treatment of lymphedema, and claims without a listed diagnosis are denied." },
      { title: "Garment limits per body part", text: "For daytime garments, CMS allows three garments per affected body part every six months. Nighttime garments and wraps have their own limits." },
      { title: "Modifier changes", text: "The DME MACs updated instructions for SC, GA, GY and GZ modifiers on lymphedema items for dates of service from January 1, 2026." },
      { title: "Custom garments and NOC codes", text: "Custom and not-otherwise-classified items need a narrative and supporting detail, or the claim cannot be processed." },
    ],
    approach: [
      { title: "Benefit first", text: "We confirm which benefit and policy applies before coding the item, because the same product can fall under different rules." },
      { title: "Count before you bill", text: "We check each patient's garment history against the payer's limits for that body part." },
      { title: "Current rules", text: "We follow the DME MAC billing articles as they are revised and update your billing setup when they change." },
      { title: "Clear patient responsibility", text: "When an item is likely not covered, we tell you early so the right notice can be given before delivery." },
    ],
    benefits: [
      "Claims coded to the current lymphedema billing rules",
      "Fewer denials for diagnosis, frequency and modifiers",
      "Insurance checks before garments are ordered",
      "Steady follow-up on unpaid garment claims",
    ],
    note: {
      title: "How the Medicare lymphedema benefit works",
      paragraphs: [
        "The benefit covers standard and custom daytime and nighttime compression garments and gradient compression wraps for each affected body part. Payment for fitting and measurement is included in the payment for the item, and the supplier must be enrolled with Medicare as a DMEPOS supplier.",
        "Compression stockings used as a secondary dressing for venous stasis ulcers are billed under a different benefit, the surgical dressings benefit, with its own rules. We confirm which one applies before billing.",
      ],
      source: [
        { label: "CMS: Lymphedema Compression Treatment Items", href: "https://www.cms.gov/medicare/payment/fee-schedules/durable-medical-equipment-prosthetic-devices-prosthetics-orthotics-supplies/lymphedema-compression-treatment-items" },
        { label: "Noridian JD DME: Lymphedema compression treatment", href: "https://med.noridianmedicare.com/web/jddme/dmepos/lymphedema-compression-treatment" },
        { label: "CGS: Lymphedema compression treatment items fact sheet", href: "https://cgsmedicare.com/jc/education/fact_sheets/lct.html" },
      ],
    },
    faqs: [
      { q: "Does Medicare cover compression garments?", a: "Medicare covers gradient compression garments and wraps for the treatment of lymphedema under the benefit that started on January 1, 2024. Coverage for other uses depends on the diagnosis and benefit category, so we verify each case." },
      { q: "How many compression garments can a Medicare patient receive?", a: "CMS allows three daytime garments per affected body part every six months. Nighttime garments and replacements have separate rules, which we check against the patient's history." },
      { q: "Do commercial plans follow the Medicare rules?", a: "Some do and many do not. Commercial and Medicaid plans set their own coverage, limits and authorization rules, so we verify each plan." },
      { q: "Can you bill custom-made lymphedema garments?", a: "Yes. Custom garments have their own HCPCS codes, and some plans require prior authorization. We prepare the claim with the measurements and details the payer asks for." },
    ],
    related: ["mastectomy-billing", "dme-billing", "insurance-verification", "ar-follow-up-denial-management"],
    articles: ["compression-garment-billing-insurance-verification", "common-dme-billing-denials"],
  },

  // ---------------------------------------------------------------- Core
  {
    slug: "medical-billing-outsourcing",
    group: "core",
    name: "Medical billing outsourcing",
    serviceType: "Offshore medical billing outsourcing",
    metaTitle: "Medical Billing Outsourcing to India",
    metaDescription:
      "Outsource medical billing to a HIPAA and SOC 2 compliant team in India. A dedicated billing team works inside your EHR for US practices and DME suppliers.",
    h1: "Medical billing outsourcing to a dedicated team in India",
    lead:
      "A HIPAA and SOC 2 compliant billing team in Coimbatore, India, working inside your EHR and payer portals as an extension of your office.",
    cardText: "A dedicated offshore billing team in India, working in your systems on US payer rules.",
    intro: [
      "Outsourcing medical billing to India gives a US practice or DME supplier a trained billing team without the cost of hiring, training and replacing staff locally. The work stays in your systems: our team logs in to your EHR, practice management software, clearinghouse and payer portals with individual user accounts.",
      "Grace Finovation Medical Billing is HIPAA compliant and SOC 2 compliant. We are a focused offshore team for behavioral health practices, DME suppliers, mastectomy and compression garment providers, and medical practices.",
    ],
    includesTitle: "What an outsourced billing team handles",
    includes: [
      { title: "Eligibility and benefits", text: "Coverage, benefits and authorization checks before visits and deliveries." },
      { title: "Charge entry and coding review", text: "Charges entered and coded from your encounters, orders and superbills." },
      { title: "Claim submission", text: "Scrubbed claims sent through your clearinghouse, with rejections fixed quickly." },
      { title: "Payment posting", text: "ERA and EOB posting, adjustments, secondary claims and patient balances." },
      { title: "Denials and AR follow-up", text: "Every denied or unpaid claim worked until it is paid, appealed or closed." },
      { title: "Credentialing", text: "Payer enrollment and renewals for new and existing providers." },
      { title: "Reporting", text: "Regular reports on collections, denials and AR, reviewed with you monthly." },
    ],
    challenges: [
      { title: "Hiring and turnover", text: "A small in-house billing team is hard to hire, train and keep, and one resignation can stall collections." },
      { title: "Cost of a full department", text: "Salaries, software seats and management time add up quickly for a small practice." },
      { title: "Specialty rules", text: "Behavioral health and DME billing need knowledge a general biller may not have." },
      { title: "Worries about offshore work", text: "Practices want to know who has access to patient data and how they will communicate with the team." },
    ],
    approach: [
      { title: "A named team", text: "You work with the same billers and one point of contact who knows your account." },
      { title: "Compliance built in", text: "HIPAA and SOC 2 compliant processes, individual logins in your systems, and no PHI by ordinary email." },
      { title: "US-hours communication", text: "A US phone line and scheduled calls at times that suit your practice." },
      { title: "Simple pricing", text: "Flat monthly plans sized to your claim volume, agreed before we start." },
    ],
    benefits: [
      "Billing capacity without local hiring",
      "Specialists in behavioral health and DME billing",
      "Your data stays in your systems",
      "Clear monthly reporting and a named contact",
    ],
    note: {
      title: "In-house, offshore or a US billing company",
      paragraphs: ["Each option can work. This is how they usually compare for a small or mid-sized practice."],
      table: {
        head: ["", "In-house team", "Grace Finovation (offshore)", "US billing company"],
        rows: [
          ["Cost", "Salaries, benefits and software", "Flat monthly plan", "Often a percentage of collections"],
          ["Coverage when staff leave", "Gaps until a hire is trained", "Team coverage", "Team coverage"],
          ["Specialty focus", "Depends on the hire", "Behavioral health and DME", "Varies by vendor"],
          ["Data location", "Your systems", "Your systems, accessed remotely", "Your systems or the vendor's"],
          ["Compliance", "Your own program", "HIPAA and SOC 2 compliant", "Varies by vendor"],
        ],
      },
    },
    faqs: [
      { q: "Is it safe to outsource medical billing to India?", a: "It is when the billing company follows HIPAA, signs a business associate agreement and controls access to patient data. Grace Finovation Medical Billing is HIPAA and SOC 2 compliant, and our team works inside your systems with individual user accounts." },
      { q: "Will we have to change our EHR or billing software?", a: "No. We work in the EHR, practice management system and clearinghouse you already use." },
      { q: "How do we communicate with the team?", a: "By email, phone on our US number and scheduled video calls. You have one named contact for your account." },
      { q: "How is outsourced billing priced?", a: "We offer flat monthly plans based on your claim volume and the services you need. We agree the price before we start." },
      { q: "How long does onboarding take?", a: "Most clients start with a review of open AR and payer setup while system access is arranged. We give you a timeline during the consultation." },
    ],
    related: ["medical-billing", "revenue-cycle-management", "behavioral-health-billing", "dme-billing"],
    articles: ["medical-billing-outsourcing-benefits", "improve-clean-claim-rate"],
  },
  {
    slug: "behavioral-health-billing",
    group: "core",
    name: "Behavioral health billing",
    serviceType: "Behavioral health and mental health billing",
    metaTitle: "Behavioral Health & Mental Health Billing",
    metaDescription:
      "Mental health billing for therapists and group practices: VOB, authorizations, psychotherapy and telehealth coding, claims, denials and AR.",
    h1: "Behavioral health medical billing for therapists and group practices",
    lead:
      "We bill psychotherapy, psychiatric evaluation, group therapy and telehealth sessions for solo therapists, group practices and treatment programs.",
    cardText: "Therapy and psychiatry claims, telehealth, authorizations and carve-out payers for solo and group practices.",
    intro: [
      "Behavioral health billing looks simple from the outside: a short list of CPT codes and a weekly session. In practice, session length decides the code, many plans send mental health claims to a separate behavioral health company, and authorizations for intensive programs run out by visit count or date.",
      "Behavioral health billing is where Grace Finovation started, and it is still a core part of our work. We verify benefits before the first session, track authorizations, code each session to the documented time and work every denial.",
    ],
    includesTitle: "What our behavioral health billing covers",
    includes: [
      { title: "Verification of benefits", text: "Mental health benefits, copay or coinsurance, deductible, visit limits, telehealth coverage and who manages the benefit." },
      { title: "Authorization management", text: "Requests and tracking for IOP, PHP, psychological testing and plans that limit outpatient visits." },
      { title: "Session coding", text: "Psychotherapy by time (90832, 90834, 90837), evaluations (90791, 90792), family and group therapy, and add-on codes." },
      { title: "Telehealth billing", text: "Place of service and modifiers set according to each payer's telehealth policy." },
      { title: "Claim submission and posting", text: "Daily or weekly claims, ERA posting and patient balances updated in your practice management system." },
      { title: "Denials and AR", text: "Carve-out misroutes, authorization denials and medical necessity requests worked until resolved." },
    ],
    challenges: [
      { title: "Carve-out payers", text: "A patient's card may name one insurer while mental health claims go to Optum, Carelon, Magellan or another behavioral health company." },
      { title: "Time-based codes", text: "Psychotherapy codes depend on documented session time. A note that does not support the time billed is a denial or an audit risk." },
      { title: "Credentialing gaps", text: "Claims for a new clinician who is not yet loaded with the payer are denied as out of network." },
      { title: "Telehealth rules", text: "Place of service codes and modifiers differ between Medicare, Medicaid and commercial plans." },
    ],
    approach: [
      { title: "Verify the right payer", text: "We confirm who actually processes the mental health benefit before the first claim." },
      { title: "Match code to note", text: "We code from session time and documentation, and we ask the clinician when the note does not support the code." },
      { title: "Watch authorizations", text: "Remaining visits and end dates are tracked so renewals go in before they lapse." },
      { title: "Plan for new clinicians", text: "We coordinate billing with credentialing so new providers are billable from their effective date." },
    ],
    benefits: [
      "Clinicians spend less time on insurance calls",
      "Fewer denials from carve-outs and lapsed authorizations",
      "Telehealth billed to each payer's rules",
      "Credentialing and billing handled by one team",
    ],
    note: {
      title: "Medicare and counselors",
      paragraphs: [
        "Since January 1, 2024, licensed mental health counselors and marriage and family therapists can enroll in Medicare Part B and bill for covered services. If you are a counselor or MFT who has not enrolled yet, we can handle the enrollment alongside your billing.",
      ],
      source: [
        { label: "CMS: Marriage and family therapists and mental health counselors", href: "https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/marriage-family-therapists-mental-health-counselors" },
      ],
    },
    faqs: [
      { q: "Do you work with solo therapists?", a: "Yes. We work with solo therapists as well as group practices, and the process is the same size as your practice." },
      { q: "Can you bill substance use disorder and intensive outpatient programs?", a: "Yes. We handle authorizations and claims for IOP and PHP levels of care, as well as outpatient therapy." },
      { q: "Which practice management systems do you use?", a: "We work in the system you already use. Tell us which one when you contact us and we will confirm." },
      { q: "Can you also get me credentialed with insurance panels?", a: "Yes. Provider credentialing is one of our services, and it works best when the same team handles your billing." },
    ],
    related: ["insurance-verification", "provider-credentialing", "ar-follow-up-denial-management", "medical-billing"],
    articles: ["behavioral-health-billing-challenges", "why-ar-follow-up-matters"],
  },
  {
    slug: "medical-billing",
    group: "core",
    name: "Medical billing",
    serviceType: "Medical billing services",
    metaTitle: "Medical Billing Services for US Practices",
    metaDescription:
      "Outsourced medical billing for US practices: charge entry, coding review, claim scrubbing, submission, payment posting and AR follow-up.",
    h1: "Medical billing services for US healthcare practices",
    lead:
      "We run the billing office for medical practices: charges, claims, payments and follow-up, inside the systems you already use.",
    cardText: "Charge entry, claim scrubbing, submission, payment posting and patient balances for medical practices.",
    intro: [
      "Most practices lose billing revenue in small, repeated ways: charges entered late, claims sent with avoidable errors, payments posted without checking the contract rate, and unpaid claims left to age past the filing limit.",
      "Our medical billing service closes those gaps. A dedicated team works your charges and claims daily, posts every payment and follows up on what is unpaid, with a regular report on where your money is.",
    ],
    includesTitle: "What our medical billing service covers",
    includes: [
      { title: "Patient registration review", text: "Demographics and insurance details checked, because a wrong member ID is one of the most common reasons for a rejected claim." },
      { title: "Charge entry", text: "Charges entered from your encounters or superbills, with codes and units checked against the visit." },
      { title: "Coding review", text: "CPT, HCPCS and ICD-10-CM codes and modifiers reviewed for consistency with the documentation." },
      { title: "Claim scrubbing and submission", text: "Claims checked against payer edits and sent electronically through your clearinghouse." },
      { title: "Payment posting", text: "ERA and paper EOB posting, adjustments, secondary claims and underpayment flags." },
      { title: "Patient statements", text: "Patient balances and statements prepared according to your policies." },
      { title: "AR follow-up", text: "Unpaid claims worked by payer and age, with notes on every account." },
      { title: "Reporting", text: "Monthly reports on charges, collections, denials and AR aging." },
    ],
    challenges: [
      { title: "Front-end errors", text: "Eligibility, demographic and authorization errors cause many rejections and are cheap to prevent." },
      { title: "Unworked denials", text: "Denials that are not worked quickly can pass appeal and timely filing limits." },
      { title: "Staff turnover", text: "When one in-house biller leaves, the knowledge of your payers often leaves too." },
      { title: "No clear numbers", text: "Without regular reporting, it is hard to tell whether collections are on track." },
    ],
    approach: [
      { title: "Daily work", text: "Charges, claims and postings are handled every working day, so nothing waits for a monthly push." },
      { title: "Root causes", text: "Repeated errors are traced to their source and fixed in your setup or workflow." },
      { title: "Your systems", text: "We work in your practice management system and clearinghouse, so you keep full access to your data." },
      { title: "One point of contact", text: "You have a named contact who knows your account and answers your questions." },
    ],
    benefits: [
      "Cleaner claims on the first submission",
      "Payments posted and reconciled promptly",
      "Unpaid claims followed up before they age out",
      "Billing costs that scale with your volume",
    ],
    faqs: [
      { q: "Which specialties do you bill for?", a: "Our main specialties are behavioral health and DME, including mastectomy and compression garments. We also bill for general medical practices. Tell us your specialty and we will tell you honestly whether we are a good fit." },
      { q: "Are you a US company?", a: "No. Grace Finovation Medical Billing is based in Coimbatore, India, and serves US healthcare providers remotely. We have a US phone number for client calls." },
      { q: "How do you protect patient information?", a: "We are HIPAA compliant and SOC 2 compliant. We work inside your systems with individual user accounts, sign a business associate agreement with each client before we access patient information, and do not send patient information by ordinary email." },
      { q: "How long does it take to start?", a: "After we agree on scope and get system access, onboarding usually begins with a review of your open AR and payer setup. We will give you a timeline during the consultation." },
    ],
    related: ["revenue-cycle-management", "ar-follow-up-denial-management", "insurance-verification", "behavioral-health-billing"],
    articles: ["improve-clean-claim-rate", "medical-billing-outsourcing-benefits"],
  },
  {
    slug: "ar-follow-up-denial-management",
    group: "core",
    name: "AR follow-up and denial management",
    serviceType: "Accounts receivable follow-up and denial management",
    metaTitle: "AR Follow-up & Denial Management Services",
    metaDescription:
      "AR follow-up and denial management: aged claim recovery, payer follow-up, corrections, appeals and root-cause fixes for practices and DME suppliers.",
    h1: "AR follow-up and denial management",
    lead:
      "We work unpaid and denied claims until they are paid, appealed or closed for a documented reason, and we fix the causes so fewer denials come back.",
    cardText: "Aged claims worked by payer and age, denials corrected or appealed, and causes fixed at the source.",
    intro: [
      "Every unpaid claim has a deadline. Payers set timely filing limits for the first submission, and separate limits for corrections and appeals. A claim that sits in AR without action can quietly become uncollectable.",
      "Our AR team works claims by payer and age, starting with the ones closest to a deadline and the ones worth the most. Denials are corrected, reprocessed or appealed, and we track the reasons so that the same denial stops coming back.",
    ],
    includesTitle: "What our AR and denial service covers",
    includes: [
      { title: "AR clean-up", text: "A one-time review of old AR to sort collectable claims from those that are past their limits." },
      { title: "Payer follow-up", text: "Portal checks and payer calls for claim status, with the reference number and next step recorded." },
      { title: "Denial analysis", text: "Each denial reviewed by its claim adjustment reason code and remark code." },
      { title: "Corrections and resubmissions", text: "Corrected claims, reopenings and reprocessing requests sent with the right claim frequency code." },
      { title: "Appeals", text: "Written appeals with the records and policy references that support payment." },
      { title: "Underpayment review", text: "Payments compared with expected amounts, and underpaid claims disputed." },
      { title: "Reporting", text: "AR aging, denial trends and recovered amounts reported regularly." },
    ],
    challenges: [
      { title: "Deadlines", text: "Medicare allows 120 days from the initial determination to request a redetermination. Commercial plans set their own appeal windows." },
      { title: "Volume", text: "Small balances add up, but working them one by one takes time most practices do not have." },
      { title: "Repeat denials", text: "Without tracking causes, the same denial is fixed again and again." },
      { title: "Unclear status", text: "Claims marked as pending for months often need a call to find out what the payer needs." },
    ],
    approach: [
      { title: "Prioritize by deadline and value", text: "We work the claims most at risk first, then everything else in order." },
      { title: "Document every touch", text: "Every call and action is noted on the account so nothing is repeated or lost." },
      { title: "Fix the cause", text: "We report denial patterns and change the setup, coding or workflow that caused them." },
      { title: "Close the loop", text: "Claims are tracked until they are paid, appealed or written off with your approval." },
    ],
    benefits: [
      "Lower AR over 90 days",
      "Fewer claims lost to filing and appeal limits",
      "Denial trends you can act on",
      "A clear record of every follow-up",
    ],
    faqs: [
      { q: "Can you work old AR from a previous billing company?", a: "Yes. We start with an AR review to separate claims that can still be collected from those that are past their limits, then work the collectable ones first." },
      { q: "Do you write appeals?", a: "Yes. We prepare appeals with the records, policy references and forms each payer requires, and track them to a decision." },
      { q: "What is a good denial rate?", a: "It varies by specialty and payer mix. Rather than quote a benchmark, we measure your current denial rate and causes, then report how it changes." },
      { q: "Do you handle patient collections?", a: "We prepare patient statements and balances according to your policies. We do not act as a collection agency." },
    ],
    related: ["revenue-cycle-management", "medical-billing", "dme-billing", "insurance-verification"],
    articles: ["why-ar-follow-up-matters", "common-dme-billing-denials"],
  },
  {
    slug: "insurance-verification",
    group: "core",
    name: "Insurance verification (VOB)",
    serviceType: "Insurance eligibility and benefits verification",
    metaTitle: "Insurance Verification & VOB Services",
    metaDescription:
      "Eligibility and verification of benefits (VOB): coverage, deductibles, limits, authorizations and network status, checked before the visit.",
    h1: "Insurance verification and verification of benefits (VOB)",
    lead:
      "We confirm coverage, benefits and authorization requirements before the visit or delivery, so claims start clean and patients know what they owe.",
    cardText: "Coverage, benefits, limits and authorization needs confirmed before the visit or delivery.",
    intro: [
      "Many denials could have been prevented with a check before the service: inactive coverage, a different payer for the benefit, an authorization nobody requested, or a visit limit already used.",
      "Our VOB team checks each patient's coverage through payer portals and calls, records the result in your system, and flags anything that needs action before the appointment or delivery.",
    ],
    includesTitle: "What we verify",
    includes: [
      { title: "Eligibility", text: "Active coverage on the date of service, plan type, and the member and group details on file." },
      { title: "Benefits", text: "Deductible and amount met, copay or coinsurance, out-of-pocket maximum and visit or item limits." },
      { title: "Network status", text: "Whether the provider or supplier is in network for that plan, and out-of-network benefits if not." },
      { title: "Authorization requirements", text: "Whether the service or item needs prior authorization, and the payer's process for requesting it." },
      { title: "Benefit managers", text: "Whether mental health, DME or another benefit is managed by a separate company." },
      { title: "Coordination of benefits", text: "Primary and secondary coverage, so claims go to the right payer first." },
    ],
    challenges: [
      { title: "Portals that do not show everything", text: "Online eligibility often omits visit limits or authorization rules, which need a call to confirm." },
      { title: "Coverage changes", text: "Plans change at the start of the year and when patients change jobs, so a one-time check is not enough." },
      { title: "Specialty benefits", text: "Mental health and DME benefits often differ from the medical benefit shown on the card." },
      { title: "Patient surprises", text: "Patients who learn their cost after the visit are less likely to pay it." },
    ],
    approach: [
      { title: "Before the first visit", text: "New patients and new orders are verified before the appointment or delivery date." },
      { title: "Re-checks", text: "Returning patients are re-verified at the start of the plan year and when coverage changes." },
      { title: "Recorded results", text: "Each check is recorded with the date, source and reference number." },
      { title: "Clear next steps", text: "Authorizations and patient cost estimates are flagged to your team before the visit." },
    ],
    benefits: [
      "Fewer eligibility and authorization denials",
      "Patients told their expected cost up front",
      "Less front-desk time on insurance calls",
      "Claims sent to the right payer the first time",
    ],
    faqs: [
      { q: "Is a verification a guarantee of payment?", a: "No. Payers state that benefit information is not a guarantee of payment, which depends on the claim, medical necessity and the plan at the time of service. A good VOB still prevents most avoidable denials." },
      { q: "How far ahead should verification be done?", a: "For scheduled visits and DME orders, a few business days before the date of service gives time to resolve problems or request an authorization." },
      { q: "Can you verify benefits for DME and garments?", a: "Yes. We check the DME benefit, item limits, authorization rules and whether the plan requires a contracted supplier." },
      { q: "Can VOB be a standalone service?", a: "Yes. Some clients use us only for verification and authorizations, and keep billing in house." },
    ],
    related: ["behavioral-health-billing", "dme-billing", "compression-garment-billing", "medical-billing"],
    articles: ["compression-garment-billing-insurance-verification", "improve-clean-claim-rate"],
  },
  {
    slug: "revenue-cycle-management",
    group: "core",
    name: "Revenue cycle management",
    serviceType: "Revenue cycle management (RCM)",
    metaTitle: "Revenue Cycle Management (RCM) Services",
    metaDescription:
      "End-to-end revenue cycle management: credentialing, eligibility, coding, claims, payment posting, AR, denials and reporting from one team.",
    h1: "Revenue cycle management services",
    lead:
      "One team for the whole revenue cycle, from credentialing and eligibility to the final payment, with reporting that shows how each step is performing.",
    cardText: "Credentialing, eligibility, coding, claims, posting, AR and reporting run as one connected process.",
    intro: [
      "The revenue cycle is a chain. A credentialing delay becomes out-of-network denials, a missed eligibility check becomes a rejected claim, and a denial no one works becomes a write-off. When different people or vendors own different links, problems fall between them.",
      "Our revenue cycle management service puts every step with one team. We track the measures that show whether the cycle is healthy and fix the step that is causing a problem.",
    ],
    includesTitle: "The steps we manage",
    includes: [
      { title: "Provider credentialing", text: "Enrollment with payers so providers are billable from their start date." },
      { title: "Eligibility and benefits", text: "Coverage and authorization checks before services are provided." },
      { title: "Coding and charge entry", text: "Accurate codes, modifiers and units entered promptly." },
      { title: "Claims", text: "Scrubbed claims submitted electronically, with rejections fixed quickly." },
      { title: "Payment posting", text: "Payments, adjustments and patient balances posted and reconciled." },
      { title: "AR and denials", text: "Unpaid and denied claims worked until resolved." },
      { title: "Reporting", text: "Regular reports on the measures below, by payer and by provider." },
    ],
    challenges: [
      { title: "Gaps between vendors", text: "When credentialing, billing and follow-up sit with different people, no one owns the whole picture." },
      { title: "Measures nobody tracks", text: "Without days in AR or denial rate, problems are noticed only when cash drops." },
      { title: "Growth", text: "New providers, locations and payers add work faster than an in-house team can absorb it." },
      { title: "Rule changes", text: "Payer policies and coding rules change during the year." },
    ],
    approach: [
      { title: "Baseline first", text: "We measure your current numbers before changing anything, so improvement can be shown." },
      { title: "Fix upstream", text: "We correct the earliest step that causes a downstream problem." },
      { title: "Shared reporting", text: "You see the same reports we use to manage your account." },
      { title: "Steady cadence", text: "Daily work, weekly follow-up and a monthly review with you." },
    ],
    benefits: [
      "One accountable team for the full cycle",
      "Measures that show where revenue is delayed",
      "Faster onboarding for new providers",
      "Less administrative work for your staff",
    ],
    note: {
      title: "Measures we report",
      paragraphs: ["We report these measures for your account, starting from your own baseline rather than an industry claim."],
      table: {
        head: ["Measure", "What it tells you"],
        rows: [
          ["Days in AR", "How long it takes, on average, to collect what you bill"],
          ["AR over 90 days", "How much money is ageing toward filing and appeal limits"],
          ["First-pass acceptance", "How many claims are accepted without rework"],
          ["Denial rate and top reasons", "Which problems cost the most and where they start"],
          ["Net collections", "How much of what you could collect you actually collect"],
        ],
      },
    },
    faqs: [
      { q: "What is the difference between medical billing and RCM?", a: "Medical billing usually means claims, payments and follow-up. Revenue cycle management also includes the steps before the claim, such as credentialing, eligibility and authorizations, and the reporting that ties them together." },
      { q: "Can we use only part of the service?", a: "Yes. Some clients start with AR follow-up or credentialing and add other steps later." },
      { q: "Do you replace our practice management system?", a: "No. We work in the systems you already use." },
      { q: "How do you report results?", a: "We send regular reports on the measures above and review them with you each month." },
    ],
    related: ["medical-billing", "provider-credentialing", "ar-follow-up-denial-management", "insurance-verification"],
    articles: ["medical-billing-outsourcing-benefits", "why-ar-follow-up-matters"],
  },
  {
    slug: "provider-credentialing",
    group: "core",
    name: "Provider credentialing",
    serviceType: "Provider credentialing and payer enrollment",
    metaTitle: "Provider Credentialing & Payer Enrollment",
    metaDescription:
      "Credentialing for solo providers, groups and DME suppliers: CAQH, Medicare PECOS, Medicaid and commercial payers, recredentialing and revalidation.",
    h1: "Provider credentialing and payer enrollment",
    lead:
      "We prepare and track credentialing and enrollment for solo providers, group practices and DME suppliers, then keep CAQH, revalidations and recredentialing on schedule.",
    cardText: "CAQH, Medicare, Medicaid and commercial payer enrollment, then the renewals that keep you in network.",
    intro: [
      "A provider can bill a payer in network only after three things are done: the payer has credentialed the provider, a contract with an effective date is in place, and the provider is loaded in the payer's system under the right group, tax ID and location.",
      "Commercial payers commonly take 60 to 180 days per application, and the slowest payer sets your start date. We submit complete applications, follow up regularly, and confirm effective dates before patients are scheduled.",
    ],
    includesTitle: "What our credentialing service covers",
    includes: [
      { title: "Readiness review", text: "NPI, taxonomy, licenses, malpractice, tax ID and addresses checked so they match across every application." },
      { title: "CAQH profile", text: "Profile set up, documents uploaded, payers authorized and re-attestation kept current." },
      { title: "Medicare enrollment", text: "Applications in PECOS for individuals, groups and DMEPOS suppliers, including reassignment of benefits to a group." },
      { title: "Medicaid enrollment", text: "State Medicaid and managed care plan enrollment for billing and rendering providers." },
      { title: "Commercial payers", text: "Applications, follow-up and contract review for the plans you choose." },
      { title: "Group onboarding", text: "New clinicians added to existing group contracts, and departing clinicians removed." },
      { title: "Maintenance", text: "Recredentialing, revalidation, license and malpractice renewals tracked on one calendar." },
    ],
    challenges: [
      { title: "Mismatched details", text: "A different address or name format between NPPES, CAQH and the application returns the file." },
      { title: "Lapsed CAQH attestation", text: "CAQH requires re-attestation at least every 120 days. A lapsed profile stalls applications and recredentialing." },
      { title: "Closed panels", text: "Some payers do not accept new providers in certain specialties or areas." },
      { title: "Approval is not the effective date", text: "Patients seen before the effective date may not be paid in network." },
    ],
    approach: [
      { title: "One provider record", text: "We keep one verified record per provider and use it for every application." },
      { title: "Regular follow-up", text: "Every open application is checked on a set schedule and the reference numbers are logged." },
      { title: "Effective dates confirmed", text: "We confirm the effective date, group and location before marking a payer ready to bill." },
      { title: "Calendar for renewals", text: "CAQH, revalidation, recredentialing and accreditation dates are tracked ahead of time." },
    ],
    benefits: [
      "Complete applications that are not returned for missing details",
      "Clear status for every payer",
      "New clinicians billable sooner",
      "No surprise lapses in network status",
    ],
    note: {
      title: "Credentialing for solo providers, groups and DME suppliers",
      paragraphs: [
        "Solo providers usually contract under their own NPI and tax ID. Group practices run two linked tracks: the group is enrolled and contracted once, and each clinician is credentialed and linked to the group. DME suppliers also need accreditation, a surety bond and a site visit before Medicare enrollment is approved.",
      ],
      table: {
        head: ["Renewal", "Typical cycle"],
        rows: [
          ["CAQH re-attestation", "At least every 120 days (180 days in Illinois)"],
          ["Payer recredentialing (NCQA standard)", "Every 36 months"],
          ["Medicare revalidation", "Every 5 years; every 3 years for DMEPOS suppliers"],
          ["Medicaid revalidation", "At least every 5 years"],
          ["DMEPOS accreditation", "At least every 12 months under the CY 2026 rule"],
        ],
      },
      source: [
        { label: "CAQH: attestation requirements", href: "https://www.caqh.org/resources" },
        { label: "42 CFR 424.515: Medicare revalidation", href: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-P/section-424.515" },
        { label: "CMS: CY 2026 DMEPOS accreditation FAQ", href: "https://www.cms.gov/files/document/cy-2026-hh-pps.pdf" },
      ],
    },
    faqs: [
      { q: "How long does credentialing take?", a: "Commonly 60 to 180 days per commercial payer, and it varies by payer and state. Applications run in parallel, so the slowest payer usually sets the start date." },
      { q: "Can a provider see patients while credentialing is pending?", a: "It depends on the payer. Medicare can allow billing for up to 30 days before the effective date in some circumstances. Most commercial payers do not pay in network before the effective date. We confirm the rule for each payer." },
      { q: "Can you add a new therapist to our group's contracts?", a: "Yes. Adding a clinician to an existing group contract is usually faster than a new contract. Start 90 to 120 days before the clinician's first day if you can." },
      { q: "Do you credential DME suppliers?", a: "Yes. We help with Medicare DMEPOS enrollment applications and with Medicaid and commercial payer credentialing for DME suppliers." },
    ],
    related: ["behavioral-health-billing", "dme-billing", "revenue-cycle-management", "medical-billing"],
    articles: ["behavioral-health-billing-challenges", "medical-billing-outsourcing-benefits"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const DME_SERVICES = SERVICES.filter((s) => s.group === "dme");
export const CORE_SERVICES = SERVICES.filter((s) => s.group === "core");
