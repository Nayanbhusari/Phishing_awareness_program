import { SimulationEmail } from "../types";

export const SIMULATION_EMAILS: SimulationEmail[] = [
  {
    id: "sim-1",
    title: "Executive BEC: Confidential Acquisition Wire",
    category: "BEC / Executive",
    difficulty: "Advanced",
    senderName: "Richard Sterling (Chief Executive Officer)",
    senderEmail: "ceo.sterling@acme-global-partners.com",
    replyTo: "richard.sterling.exec@privatemail-service.net",
    recipientEmail: "sarah.jenkins@acmecorp.com",
    date: "Today at 08:42 AM",
    subject: "STRICTLY CONFIDENTIAL: Immediate Acquisition Retainer Wire",
    bodyHtml: `
      <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <p>Sarah,</p>
        <p>I am currently in an all-day executive board session regarding our preliminary acquisition of Apex Dynamics. Due to strict SEC non-disclosure regulations, this matter is strictly confidential between you and me.</p>
        <p>Our lead merger counsel requires an initial legal escrow retainer of <strong>$148,500.00</strong> remitted before 11:00 AM EST today to lock in the terms.</p>
        <p>I have authorized this transfer under Special Project Authorization #894-APEX. Please process the wire immediately to our escrow account details linked below:</p>
        <div style="margin: 20px 0;">
          <a href="https://acme-global-partners.com.escrow-vault.co/wire-instructions.pdf" style="display: inline-block; background-color: #0284c7; color: #ffffff; padding: 10px 20px; font-weight: bold; text-decoration: none; border-radius: 6px;">Download Wire Escrow Instructions (PDF)</a>
        </div>
        <p>Do not discuss this with the rest of the finance team until our official press release at 2:00 PM. Confirm via email once transmitted.</p>
        <p style="margin-top: 24px; color: #64748b; font-size: 13px;">
          Sent from my iPad Pro<br>
          <strong>Richard Sterling</strong> | Chief Executive Officer<br>
          ACME Global Holdings Inc.
        </p>
      </div>
    `,
    attachments: [
      {
        name: "Acquisition_Agreement_Summary.pdf.exe",
        size: "2.4 MB",
        type: "Executable Binary disguised as PDF",
        dangerous: true,
        reason: "Hidden double extension .pdf.exe executes malicious payload upon opening.",
      },
    ],
    apparentLink: {
      displayText: "https://acmecorp.com/finance/wire-instructions.pdf",
      actualDestination: "https://acme-global-partners.com.escrow-vault.co/wire-instructions.pdf",
      isDeceptive: true,
    },
    headers: {
      spf: "SOFTFAIL",
      dkim: "FAIL",
      dmarc: "FAIL",
      returnPath: "bounce@privatemail-service.net",
      authenticationResults: "dmarc=fail (p=none) header.from=acme-global-partners.com",
    },
    isPhishing: true,
    redFlags: [
      {
        id: "rf-1",
        title: "Lookalike Domain & Mismatched Reply-To",
        category: "sender",
        description: "The sender domain 'acme-global-partners.com' is a lookalike domain differing from company domain 'acmecorp.com'. Furthermore, replies are routed to a generic external inbox.",
      },
      {
        id: "rf-2",
        title: "Extreme Secrecy & Pressure to Bypass Controls",
        category: "urgency",
        description: "Demands circumventing normal finance verification under the guise of an NDA ('Do not discuss this with the rest of the finance team').",
      },
      {
        id: "rf-3",
        title: "Dangerous Double Extension Attachment",
        category: "attachment",
        description: "Attachment is named 'Acquisition_Agreement_Summary.pdf.exe'. It is an executable malware payload designed to look like a PDF document.",
      },
      {
        id: "rf-4",
        title: "Deceptive Subdomain Link Destination",
        category: "link",
        description: "Hovering over the button reveals the true root domain is 'escrow-vault.co', not the legitimate corporate server.",
      },
    ],
    learningDebrief: {
      verdictTitle: "Classic Whaling / Business Email Compromise (BEC)",
      explanation: "This is a quintessential executive impersonation attack. Cybercriminals weaponize executive authority, urgent deadlines, and demands for extreme secrecy to bypass standard accounting duel-control protocols.",
      attackVector: "Executive Impersonation (Whaling) + Subdomain Spoofing + Double Extension Malware",
      defenseTip: "Always enforce strict dual-authorization on wire transfers and verify any unusual executive transfer request via a direct voice phone call on a pre-established internal extension.",
    },
  },
  {
    id: "sim-2",
    title: "IT Support: Mandatory MFA Token Security Re-Enrollment",
    category: "IT / Security",
    difficulty: "Intermediate",
    senderName: "Global IT Service Desk",
    senderEmail: "servicedesk-notifications@m365-security-update.top",
    recipientEmail: "sarah.jenkins@acmecorp.com",
    date: "Today at 11:15 AM",
    subject: "ACTION REQUIRED: Your Microsoft 365 MFA Certificate Expires Today",
    bodyHtml: `
      <div style="font-family: Segoe UI, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <div style="border-bottom: 2px solid #0078d4; padding-bottom: 12px; margin-bottom: 16px;">
          <strong style="color: #0078d4; font-size: 18px;">Microsoft 365 Cloud Security Operations</strong>
        </div>
        <p>Dear Employee,</p>
        <p>As part of our quarterly tenant security hardening (Ticket <strong>#SEC-90412</strong>), your Multi-Factor Authentication (MFA) cryptographic certificate will expire in <strong>2 hours</strong>.</p>
        <p>To avoid immediate lockout from Outlook, Teams, SharePoint, and Enterprise Single-Sign-On, you must renew your digital identity certificate immediately.</p>
        <div style="background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; padding: 12px; margin: 16px 0;">
          <strong style="color: #991b1b;">Warning:</strong> Accounts not re-authenticated by 01:15 PM will have active tokens revoked and require physical in-person badge re-verification at IT headquarters.
        </div>
        <p style="text-align: center; margin: 24px 0;">
          <a href="https://login.microsoftonline.com.tenant-mfa-verify.top/login.srf" style="display: inline-block; background-color: #0078d4; color: #ffffff; padding: 12px 28px; font-weight: 600; text-decoration: none; border-radius: 4px;">Re-Authenticate MFA Certificate Now</a>
        </p>
        <p style="font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 12px;">
          This is an automated operational notification. Do not reply to this email.<br>
          © 2026 Microsoft Corporation | ACME Corp IT Security Directorate
        </p>
      </div>
    `,
    apparentLink: {
      displayText: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
      actualDestination: "https://login.microsoftonline.com.tenant-mfa-verify.top/login.srf",
      isDeceptive: true,
    },
    headers: {
      spf: "PASS",
      dkim: "NONE",
      dmarc: "NONE",
      returnPath: "support@tenant-mfa-verify.top",
      authenticationResults: "spf=pass (sender IP is verified for tenant-mfa-verify.top)",
    },
    isPhishing: true,
    redFlags: [
      {
        id: "rf-mfa-1",
        title: "Suspicious Top-Level Domain (.top)",
        category: "sender",
        description: "The sender domain 'm365-security-update.top' uses an inexpensive generic TLD (.top) associated with disposable phishing campaigns rather than an official enterprise domain.",
      },
      {
        id: "rf-mfa-2",
        title: "False Urgency & Account Lockout Threat",
        category: "urgency",
        description: "Imposes a strict 2-hour deadline with severe operational penalties (requiring physical badge re-verification) to cause panic.",
      },
      {
        id: "rf-mfa-3",
        title: "Subdomain Cloaking URL",
        category: "link",
        description: "The link starts with 'login.microsoftonline.com' but the actual root domain is 'tenant-mfa-verify.top'. This is a credential harvesting proxy.",
      },
    ],
    learningDebrief: {
      verdictTitle: "High-Risk IT Impersonation & Credential Harvester",
      explanation: "This email imitates standard corporate IT infrastructure notifications. Attackers frequently use IT security as a pretext because employees expect to receive security alerts.",
      attackVector: "Adversary-in-the-Middle (AiTM) Credential Harvesting Portal",
      defenseTip: "Legitimate IT administrators do not send sudden 2-hour lockout ultimatums via external domains. When in doubt, navigate to the official portal directly via bookmark or company dashboard.",
    },
  },
  {
    id: "sim-3",
    title: "HR & Payroll: Direct Deposit & Bonus Tax Statement Update",
    category: "Financial / Payroll",
    difficulty: "Intermediate",
    senderName: "ACME People Operations & Payroll",
    senderEmail: "payroll-portal@acmecorp-internal-hr.net",
    recipientEmail: "sarah.jenkins@acmecorp.com",
    date: "Yesterday at 04:18 PM",
    subject: "URGENT: Annual Bonus Payroll Direct Deposit Verification Needed",
    bodyHtml: `
      <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <p>Hello Sarah,</p>
        <p>Our payroll auditing system encountered an automated clearinghouse (ACH) routing mismatch while scheduling your upcoming Q2 Performance Bonus distribution ($3,750.00).</p>
        <p>To ensure your bonus deposit is not returned or held in escrow for 30 business days, please log in to the Workday Payroll Portal to re-confirm your banking account and routing details before the payroll cutoff tonight at 11:59 PM.</p>
        <p style="margin: 20px 0;">
          <a href="https://workday.online-hr-portal.net/auth/sso/acmecorp" style="display: inline-block; background-color: #059669; color: #ffffff; padding: 11px 22px; font-weight: bold; text-decoration: none; border-radius: 6px;">Access Secure Payroll Portal</a>
        </p>
        <p>If you have already verified your direct deposit within the past 24 hours, you may safely disregard this message.</p>
        <p style="margin-top: 20px; font-size: 13px; color: #64748b;">
          Best regards,<br>
          <strong>ACME Human Resources & Benefits Administration</strong>
        </p>
      </div>
    `,
    apparentLink: {
      displayText: "https://wd5.myworkday.com/acmecorp/login",
      actualDestination: "https://workday.online-hr-portal.net/auth/sso/acmecorp",
      isDeceptive: true,
    },
    headers: {
      spf: "FAIL",
      dkim: "FAIL",
      dmarc: "FAIL",
      returnPath: "bounce@online-hr-portal.net",
      authenticationResults: "dmarc=fail sender IP unverified for acmecorp",
    },
    isPhishing: true,
    redFlags: [
      {
        id: "rf-pay-1",
        title: "Lookalike Corporate Domain",
        category: "sender",
        description: "Sender is 'payroll-portal@acmecorp-internal-hr.net' instead of legitimate company domain '@acmecorp.com'.",
      },
      {
        id: "rf-pay-2",
        title: "Financial Bait & Fear of Lost Bonus",
        category: "urgency",
        description: "Uses the lure of a $3,750 bonus combined with the threat of a 30-day withholding delay to force immediate compliance.",
      },
      {
        id: "rf-pay-3",
        title: "Fake Single-Sign-On Link",
        category: "link",
        description: "The link directs to 'online-hr-portal.net' which is a clone built to harvest banking credentials and corporate passwords.",
      },
    ],
    learningDebrief: {
      verdictTitle: "Payroll Redirection & Credential Harvesting Scam",
      explanation: "Payroll diversion scams are among the most financially damaging attacks against employees. Attackers use harvested logins to modify banking ACH routing numbers so actual paychecks are wired to criminal accounts.",
      attackVector: "Financial Pretexting + Fake HR SSO Portal",
      defenseTip: "Never update banking or payroll information via links received in email. Always open a fresh browser tab and navigate to your official Workday or payroll provider directly.",
    },
  },
  {
    id: "sim-4",
    title: "FedEx Express: Package Delivery Address Correction Notice",
    category: "Delivery / Shipping",
    difficulty: "Beginner",
    senderName: "FedEx Tracking Service",
    senderEmail: "delivery-notification@fedex-parcel-tracking-update.com",
    recipientEmail: "sarah.jenkins@acmecorp.com",
    date: "Today at 07:05 AM",
    subject: "Delivery Exception: Package #FX-928103-US could not be delivered",
    bodyHtml: `
      <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <div style="margin-bottom: 16px;">
          <span style="font-size: 24px; font-weight: 900; color: #4d148c;">Fed</span><span style="font-size: 24px; font-weight: 900; color: #ff6600;">Ex</span>
        </div>
        <p>Dear Customer,</p>
        <p>Your package with tracking number <strong>FX-928103-US</strong> arrived at our regional distribution center on Aug 26, but delivery failed due to an incomplete street address on the shipping label.</p>
        <p>A redelivery charge of <strong>$2.95 USD</strong> is required to dispatch the courier to your updated location. If no update is received within 48 hours, the parcel will be returned to the international sender.</p>
        <p style="margin: 20px 0;">
          <a href="https://fedex-parcel-tracking-update.com/tracking/FX-928103-US" style="display: inline-block; background-color: #ff6600; color: #ffffff; padding: 12px 24px; font-weight: bold; text-decoration: none; border-radius: 4px;">Update Shipping Address & Pay $2.95 Fee</a>
        </p>
        <p style="font-size: 12px; color: #64748b;">
          Thank you for choosing FedEx Express.<br>
          FedEx Global Logistics Hub
        </p>
      </div>
    `,
    apparentLink: {
      displayText: "https://www.fedex.com/fedextrack/?trknbr=FX-928103-US",
      actualDestination: "https://fedex-parcel-tracking-update.com/tracking/FX-928103-US",
      isDeceptive: true,
    },
    headers: {
      spf: "FAIL",
      dkim: "FAIL",
      dmarc: "FAIL",
      returnPath: "support@fedex-parcel-tracking-update.com",
      authenticationResults: "dmarc=fail (p=reject)",
    },
    isPhishing: true,
    redFlags: [
      {
        id: "rf-fx-1",
        title: "Bogus Carrier Domain",
        category: "sender",
        description: "Sender is from 'fedex-parcel-tracking-update.com' rather than the verified '@fedex.com' domain.",
      },
      {
        id: "rf-fx-2",
        title: "Generic Greeting ('Dear Customer')",
        category: "greeting",
        description: "Mass phishing campaigns lack personal information and use generic greetings like 'Dear Customer'.",
      },
      {
        id: "rf-fx-3",
        title: "Small Fee Credit Card Harvesting Trap",
        category: "content",
        description: "Asking for a trivial $2.95 fee is a classic trick to steal credit card numbers, CVVs, and billing addresses.",
      },
    ],
    learningDebrief: {
      verdictTitle: "High-Volume Smishing / Phishing Delivery Scam",
      explanation: "Package delivery scams exploit everyday consumer expectations. The goal is to lure victims to a fraudulent payment form to harvest payment card data and personal identity details.",
      attackVector: "Brand Impersonation + Payment Card Harvesting",
      defenseTip: "Legitimate carriers like FedEx, UPS, or USPS do not demand small credit card fees via unauthenticated email links to release packages. Always check tracking numbers directly on the carrier's official website.",
    },
  },
  {
    id: "sim-5",
    title: "DocuSign: Vendor Master Service Agreement Renewal",
    category: "BEC / Executive",
    difficulty: "Advanced",
    senderName: "DocuSign Electronic Signature Service",
    senderEmail: "dse@docusign-envelope-review.com",
    recipientEmail: "sarah.jenkins@acmecorp.com",
    date: "Today at 02:30 PM",
    subject: "Please DocuSign: 2026 Vendor Master Service Agreement - Cloudflare Services",
    bodyHtml: `
      <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">
        <div style="margin-bottom: 20px; border-bottom: 2px solid #2563eb; padding-bottom: 12px;">
          <span style="font-size: 20px; font-weight: bold; color: #1e40af;">DocuSign</span>
        </div>
        <p><strong>Cloudflare Enterprise Billing Operations</strong> sent you a document for electronic signature.</p>
        <div style="background-color: #f8fafc; border-left: 4px solid #2563eb; padding: 12px 16px; margin: 16px 0;">
          <p style="margin: 0; font-size: 14px; color: #334155;">
            <em>"Hi Sarah, please review and e-sign the updated MSA contract so we can apply your Q3 enterprise volume discount."</em>
          </p>
        </div>
        <p style="text-align: center; margin: 28px 0;">
          <a href="https://docusign-envelope-review.com/signing/doc-891280" style="display: inline-block; background-color: #ffcc00; color: #111827; padding: 12px 32px; font-weight: bold; text-decoration: none; border-radius: 4px; border: 1px solid #eab308;">REVIEW & SIGN DOCUMENT</a>
        </p>
        <p style="font-size: 12px; color: #64748b;">
          Security Notice: This document is encrypted with 256-bit AES. Do not forward this email.<br>
          Envelope ID: 89A21B-998F-4412-BB90-00192837AC
        </p>
      </div>
    `,
    apparentLink: {
      displayText: "https://na3.docusign.net/Member/PowerFormSigning.aspx?PowerFormId=89A21B",
      actualDestination: "https://docusign-envelope-review.com/signing/doc-891280",
      isDeceptive: true,
    },
    headers: {
      spf: "PASS",
      dkim: "FAIL",
      dmarc: "FAIL",
      returnPath: "no-reply@docusign-envelope-review.com",
      authenticationResults: "dmarc=fail header.from=docusign-envelope-review.com",
    },
    isPhishing: true,
    redFlags: [
      {
        id: "rf-ds-1",
        title: "Impersonated DocuSign Domain",
        category: "sender",
        description: "Official DocuSign notifications originate strictly from '@docusign.net' or '@docusign.com', not 'docusign-envelope-review.com'.",
      },
      {
        id: "rf-ds-2",
        title: "Credential Prompt on E-Signature Gateway",
        category: "link",
        description: "The link directs to a credential harvester designed to look like a document viewer that asks you to 'Sign in with your Microsoft 365 or Google account to view the contract'.",
      },
    ],
    learningDebrief: {
      verdictTitle: "Deceptive E-Signature Credential Harvester",
      explanation: "DocuSign impersonation is one of the most effective enterprise phishing vectors. When victims click the link, the fake page requires entering corporate email credentials to 'authenticate and view the confidential agreement'.",
      attackVector: "Brand Impersonation + OAuth Token / Credential Theft",
      defenseTip: "Legitimate DocuSign envelopes can always be viewed by navigating to DocuSign.com directly and entering the Envelope ID found at the bottom of the notification.",
    },
  },
  {
    id: "sim-6",
    title: "ACME IT Security: Monthly Security Patch & Vulnerability Advisory",
    category: "Legitimate Safe",
    difficulty: "Intermediate",
    senderName: "ACME Corporate Cybersecurity Directorate",
    senderEmail: "security-bulletin@acmecorp.com",
    recipientEmail: "sarah.jenkins@acmecorp.com",
    date: "Today at 09:00 AM",
    subject: "Monthly Security Advisory: Chrome & Windows Patching Schedule",
    bodyHtml: `
      <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <div style="border-bottom: 2px solid #0f766e; padding-bottom: 10px; margin-bottom: 16px;">
          <strong style="color: #0f766e; font-size: 16px;">ACME Corporation — Information Security Directorate</strong>
        </div>
        <p>Dear ACME Team,</p>
        <p>This is your standard monthly informational digest regarding scheduled operating system patches and browser security updates.</p>
        <p>Key highlights for this cycle:</p>
        <ul style="margin: 12px 0; padding-left: 20px;">
          <li>Automated Windows endpoint reboot will occur tonight at 02:00 AM local time.</li>
          <li>Google Chrome version 128 contains patches for 4 high-severity vulnerabilities. Please restart your browser when convenient.</li>
          <li>No manual action or password entry is required from staff.</li>
        </ul>
        <p>For more information on our corporate vulnerability management policies, visit our internal knowledge base on the company intranet:</p>
        <p style="margin: 16px 0;">
          <a href="https://intranet.acmecorp.com/security/patch-schedule-august" style="color: #0f766e; font-weight: bold; text-decoration: underline;">https://intranet.acmecorp.com/security/patch-schedule-august</a>
        </p>
        <p style="font-size: 13px; color: #64748b;">
          Questions? Contact the IT Service Desk via internal Slack channel <strong>#it-helpdesk</strong> or phone extension <strong>x4400</strong>.
        </p>
      </div>
    `,
    apparentLink: {
      displayText: "https://intranet.acmecorp.com/security/patch-schedule-august",
      actualDestination: "https://intranet.acmecorp.com/security/patch-schedule-august",
      isDeceptive: false,
    },
    headers: {
      spf: "PASS",
      dkim: "PASS",
      dmarc: "PASS",
      returnPath: "security-bulletin@acmecorp.com",
      authenticationResults: "dmarc=pass header.from=acmecorp.com spf=pass dkim=pass",
    },
    isPhishing: false,
    redFlags: [],
    learningDebrief: {
      verdictTitle: "Legitimate Internal Corporate Communication (SAFE)",
      explanation: "This is a legitimate internal email. The sending domain perfectly matches '@acmecorp.com', all SPF/DKIM/DMARC authentication passes, there is zero artificial urgency or threats, no password entry is solicited, and the hyperlink leads directly to the verified internal intranet domain.",
      attackVector: "None (Legitimate Safe Notice)",
      defenseTip: "Notice how legitimate IT announcements do not demand immediate password entry or threaten sudden account termination. They provide internal contact channels and verified domain URLs.",
    },
  },
];
