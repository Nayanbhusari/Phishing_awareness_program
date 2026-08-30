import { CaseStudy } from "../types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-ubiquiti",
    title: "The $46.7 Million Executive BEC Heist",
    organization: "Ubiquiti Networks Inc.",
    year: "2015",
    financialImpact: "$46,700,000 USD (Approx. $15M recovered later)",
    attackType: "Business Email Compromise (Whaling / Executive Impersonation)",
    summary:
      "Cybercriminals targeted the finance department of network hardware maker Ubiquiti Networks, impersonating top executives and outside legal counsel to direct overseas wire transfers for fictional acquisitions.",
    howItHappened: [
      "Attackers created lookalike email domains mimicking Ubiquiti executive addresses.",
      "Spear-phishing emails were sent to employee accounting staff claiming the CEO was closing an urgent, confidential overseas acquisition.",
      "The emails instructed the accounting employee to wire millions of dollars directly to overseas accounts controlled by the criminal group.",
      "Over multiple days, 14 fraudulent wire transfers totaling $46.7M were processed before an outside banking partner notified the company.",
    ],
    vulnerabilitiesExploited: [
      "Lack of mandatory Out-of-Band (voice phone call) verification for multi-million dollar wires.",
      "Failure to enforce strict dual-authorization on wire transfers exceeding financial thresholds.",
      "High executive deference culture: employees feared challenging executive requests marked 'Confidential & Urgent'.",
    ],
    outcomeAndDamages:
      "Ubiquiti disclosed the $46.7M loss in an SEC quarterly filing. The Chief Financial Officer resigned shortly after, and the company overhauled internal financial controls.",
    keyTakeaways: [
      "Never execute bank wire transfers based solely on email instructions, regardless of who appears in the 'From' header.",
      "Establish strict dual-control protocols where at least two authorized managers must independently approve transfers above a set limit.",
      "Always call the requesting executive at their verified internal desk phone to confirm unusual financial transactions.",
    ],
  },
  {
    id: "case-target",
    title: "Target Corp: The HVAC Vendor Phishing Breach",
    organization: "Target Corporation",
    year: "2013",
    financialImpact: "$202 Million in total costs + $18.5M multi-state settlement",
    attackType: "Supply Chain Spear-Phishing (Third-Party Vendor Compromise)",
    summary:
      "Attackers compromised Fazio Mechanical Services, a small third-party refrigeration/HVAC vendor in Pennsylvania, via an email phishing lure containing Citadel malware. They stole vendor network credentials to breach Target's corporate network.",
    howItHappened: [
      "An employee at Fazio Mechanical Services opened a phishing email containing malware.",
      "The malware captured the employee's login credentials used to access Target's vendor billing portal.",
      "Because Target's vendor network was not strictly segmented from internal point-of-sale (POS) systems, attackers pivoted internally.",
      "Attackers deployed custom memory-scraping malware across thousands of cash registers, stealing 40 million credit/debit card numbers and 70 million customer records.",
    ],
    vulnerabilitiesExploited: [
      "Third-party vendor lacked robust email filtering and security awareness training.",
      "Absence of Multi-Factor Authentication (MFA) on the external vendor portal.",
      "Inadequate network segmentation between vendor portals and sensitive payment card environments.",
    ],
    outcomeAndDamages:
      "Target suffered a 46% drop in quarterly profit, the CEO and CIO resigned, and the company paid over $200 million in settlements, card reissuance fees, and forensic audits.",
    keyTakeaways: [
      "Supply chain and third-party vendors are high-value conduits for attackers targeting large enterprises.",
      "Every external portal, especially vendor gateways, MUST enforce phishing-resistant Multi-Factor Authentication.",
      "Strict network segmentation and the principle of least privilege must isolate third-party access.",
    ],
  },
  {
    id: "case-deepfake-vishing",
    title: "The $243,000 AI Voice Cloning (Vishing) Heist",
    organization: "UK Energy Subsidiary of German Parent Firm",
    year: "2019",
    financialImpact: "€220,000 (~$243,000 USD)",
    attackType: "AI-Powered Voice Vishing (Synthetic Deepfake Audio)",
    summary:
      "The managing director of a UK-based energy company received a phone call from what sounded exactly like his German boss (the parent company's CEO), demanding an urgent transfer of €220,000 to a Hungarian supplier within an hour.",
    howItHappened: [
      "Cybercriminals used generative deepfake voice synthesis trained on public YouTube interviews and conference speeches of the German CEO.",
      "The attacker called the UK director with the exact German accent, vocal tone, and inflection of the CEO.",
      "The fake voice instructed the director to wire the funds urgently to a Hungarian supplier, promising an immediate reimbursement transfer.",
      "After the wire was dispatched, the attacker called a second time asking for another transfer, prompting the UK director to call the CEO's genuine personal number, discovering the scam.",
    ],
    vulnerabilitiesExploited: [
      "Human reliance on voice familiarity as an absolute proof of identity.",
      "Absence of a shared company duress code or cryptographic verification for phone-initiated transfers.",
      "Artificial urgency placed on an international same-day wire transfer.",
    ],
    outcomeAndDamages:
      "The funds were immediately funneled through Hungarian bank accounts and laundered internationally before authorities could freeze the transfer.",
    keyTakeaways: [
      "Audio and video can now be synthetically generated with high fidelity using AI. Voice familiarity alone is no longer proof of identity.",
      "Organizations must implement verbal challenge-response verification protocols for phone-directed fund transfers.",
      "If an urgent financial call arrives unexpectedly, hang up and dial the caller back on their verified directory number.",
    ],
  },
  {
    id: "case-facebook-google",
    title: "The $121 Million Fake Invoice Quanta Scam",
    organization: "Google & Facebook (Meta)",
    year: "2013 – 2015",
    financialImpact: "$121,000,000 USD (Over $100M recovered by DOJ)",
    attackType: "Vendor Impersonation / Forged Corporate Invoicing",
    summary:
      "A Lithuanian cybercriminal set up a shell company in Latvia with the same name as Taiwanese electronics manufacturer Quanta Computer. Over two years, he sent forged invoices, contracts, and corporate stamps to Google and Facebook finance departments.",
    howItHappened: [
      "The criminal registered 'Quanta Computer Inc.' in Latvia and opened corporate bank accounts across Cyprus, Latvia, and Lithuania.",
      "He sent phishing emails and forged invoices for genuine hardware deliveries directly to Facebook and Google accounts payable teams.",
      "Finance staff paid the invoices under the assumption they were paying legitimate Taiwanese hardware supplier Quanta Computer.",
      "Facebook wired $99 Million and Google wired $23 Million before the scheme was unraveled by the US Department of Justice.",
    ],
    vulnerabilitiesExploited: [
      "Accounts payable staff failed to cross-reference bank account jurisdiction (Latvia/Cyprus vs Taiwan).",
      "No automated invoice reconciliation with signed physical procurement receipts.",
      "Implicit trust in familiar vendor branding attached to PDFs.",
    ],
    outcomeAndDamages:
      "The perpetrator was extradited to the US, sentenced to 5 years in federal prison, and forced to forfeit $50M in seized assets. Both tech giants dramatically tightened accounts payable verification.",
    keyTakeaways: [
      "Any change in vendor banking details or foreign remit-to accounts must trigger an automatic hold and mandatory secondary audit.",
      "Never approve invoices based solely on matching brand logos or convincing PDF formatting.",
    ],
  },
];
