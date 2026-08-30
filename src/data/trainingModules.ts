import { ModuleSection } from "../types";

export const TRAINING_MODULES: ModuleSection[] = [
  {
    id: "module-1",
    title: "1. The Anatomy & Vectors of Phishing Attacks",
    subtitle: "Understand how cybercriminals weaponize digital communication and deceive human psychology.",
    summary:
      "Over 90% of all organizational cyber breaches originate with a single deceptive communication. Learn how phishing evolved from crude mass emails into sophisticated, AI-driven targeted operations.",
    keyPoints: [
      {
        title: "The Human Element Attack Vector",
        description: "Cybercriminals bypass technical firewalls by targeting human cognitive shortcuts: trust, urgency, fear, and authority.",
        icon: "ShieldAlert",
      },
      {
        title: "Multiple Attack Delivery Channels",
        description: "Phishing spans email, SMS (Smishing), Voice/AI Deepfakes (Vishing), QR Codes (Quishing), and social media pretexting.",
        icon: "Smartphone",
      },
      {
        title: "The Cyber Kill Chain Initial Access",
        description: "Phishing is rarely the final goal; it is the entry point used to deploy ransomware, steal session cookies, or intercept wire transfers.",
        icon: "KeyRound",
      },
    ],
    detailedContent: [
      {
        heading: "What is Phishing and Why Does it Succeed?",
        body: "Phishing is a form of social engineering where attackers impersonate trustworthy entities (executives, banks, IT administrators, government agencies) to manipulate victims into revealing confidential information, clicking malicious links, or executing unauthorized financial transactions. It exploits human nature rather than software vulnerabilities.",
        callout: {
          type: "danger",
          title: "Critical Statistic",
          text: "According to the Verizon Data Breach Investigations Report (DBIR), 74% of all breaches involve the human element, and phishing remains the #1 initial access vector for ransomware and corporate espionage.",
        },
        bulletPoints: [
          "Volume Phishing: Mass-scale, generic emails sent to millions hoping a fraction take the bait (e.g., fake package delivery, Netflix account suspended).",
          "Spear Phishing: Highly customized, researched attacks targeting specific individuals using personalized details gleaned from LinkedIn, public records, or social media.",
          "Whaling (Executive BEC): Tailored spear-phishing aimed directly at C-suite executives, directors, or finance staff capable of authorizing large fund transfers.",
        ],
      },
      {
        heading: "Emerging & Multi-Channel Phishing Vectors",
        body: "Modern cyber adversaries rarely limit themselves to plain text emails. As email filters improve, threat actors pivot across communication channels.",
        bulletPoints: [
          "Smishing (SMS Phishing): Urgent text messages claiming urgent bank fraud alerts, USPS/FedEx customs fees, or two-factor authentication reset codes.",
          "Vishing & Voice Deepfakes (Voice Phishing): Phone calls with synthetic AI-cloned voices impersonating CEOs or vendor executives instructing rapid wire transfers.",
          "Quishing (QR Code Phishing): Malicious QR codes in emails, parking meters, or office printouts that bypass email URL scanners since the link is encoded in an image.",
          "Watering Hole & Clone Phishing: Replicating a legitimate email previously received by the victim, but replacing attachments or links with weaponized duplicates.",
        ],
        callout: {
          type: "warning",
          title: "Beware of Quishing (QR Codes)",
          text: "Never scan QR codes sent via email demanding login credential updates. Secure email gateways struggle to parse QR codes, making them a favorite vector for credential harvesting.",
        },
      },
    ],
    quiz: [
      {
        id: "m1-q1",
        module: 1,
        question: "What differentiates 'Spear Phishing' from generic mass phishing?",
        options: [
          { id: "a", text: "Spear phishing uses encrypted viruses that cannot be detected by antivirus.", isCorrect: false },
          { id: "b", text: "Spear phishing is tailored with personalized research targeting a specific individual or organization.", isCorrect: true },
          { id: "c", text: "Spear phishing is conducted exclusively over SMS text messages.", isCorrect: false },
          { id: "d", text: "Spear phishing always originates from state-sponsored military groups.", isCorrect: false },
        ],
        explanation: "Spear phishing involves thorough reconnaissance on the victim (name, job title, projects, colleagues) to craft highly credible, context-rich messages.",
        proTip: "If an email references a real internal project or recent colleague's name but asks for something unusual, verify with that person directly via phone or in person.",
      },
      {
        id: "m1-q2",
        module: 1,
        question: "Why are attackers increasingly using QR codes (Quishing) in phishing emails?",
        options: [
          { id: "a", text: "QR codes automatically execute malware without needing user permission.", isCorrect: false },
          { id: "b", text: "QR codes hide the destination URL from traditional email gateway text and link scanners.", isCorrect: true },
          { id: "c", text: "QR codes can only be scanned on company-managed devices.", isCorrect: false },
          { id: "d", text: "QR codes are required by modern web browsers for two-factor login.", isCorrect: false },
        ],
        explanation: "Traditional email security scanners parse HTML text and anchor links. Because a QR code is an image, the malicious URL is invisible to basic text scanners until decoded.",
        proTip: "Never use your mobile phone camera to scan login QR codes displayed in unexpected emails.",
      },
    ],
  },
  {
    id: "module-2",
    title: "2. Identifying Suspicious Emails: The 5 Red Flag Zones",
    subtitle: "Master the forensic breakdown of email headers, deceptive hyperlinks, and weaponized payloads.",
    summary:
      "Phishing emails almost always leave technical and contextual footprints. Learn the systematic 5-Zone Inspection Method to spot even the most convincing fraudulent emails in seconds.",
    keyPoints: [
      {
        title: "Sender Header & Display Name Spoofing",
        description: "Checking the display name is not enough; inspect the actual domain following the '@' sign and reply-to discrepancies.",
        icon: "AtSign",
      },
      {
        title: "Hyperlink Deception & Typosquatting",
        description: "Anchor text in emails can say anything. Hovering reveals the true destination domain, hidden subdomains, or URL shorteners.",
        icon: "Link2",
      },
      {
        title: "Weaponized File Attachments",
        description: "Double extensions (invoice.pdf.exe), macro-enabled spreadsheets (.xlsm, .docm), and disk images (.iso, .vhd) used to bypass filters.",
        icon: "FileWarning",
      },
    ],
    detailedContent: [
      {
        heading: "Zone 1: Sender Address & Header Anatomy",
        body: "Attackers commonly disguise themselves using 'Display Name Spoofing'. Your email client might show 'Microsoft Security <security-alert@micros0ft-support-portal.top>', where the display name looks authentic but the actual sending mailbox domain is malicious or compromised.",
        callout: {
          type: "tip",
          title: "Golden Rule of Email Headers",
          text: "Always look past the friendly display name. Check the exact characters after the '@' sign. Look for lookalike domains (e.g., 'paypa1.com', 'micros0ft.com', 'rnicrosoft.com' with 'r' and 'n' mimicking 'm').",
        },
        bulletPoints: [
          "Display Name Spoofing: Setting the contact name to 'CEO John Doe' while the sending address is 'ceo.john.doe.exec@gmail.com'.",
          "Lookalike Domains (Typosquatting): Registering domains with subtle misspellings (e.g., 'company-support.com' instead of 'company.com').",
          "Mismatched Reply-To Address: The 'From' address looks internal, but the hidden 'Reply-To' header directs your response to an external criminal inbox.",
        ],
      },
      {
        heading: "Zone 2: Hyperlink Anatomy & Destination Inspection",
        body: "Never click a link blindly. In HTML emails, the text you see is merely a label. The underlying `href` attribute determines where your browser navigates.",
        callout: {
          type: "warning",
          title: "How to Read Complex URLs",
          text: "Find the FIRST single forward slash ('/') after 'https://'. Read immediately backwards to find the true domain! In 'https://login.microsoft.com.account-verify.net/auth', the real destination is 'account-verify.net', NOT Microsoft!",
        },
        bulletPoints: [
          "Subdomain Cloaking: Prepending reputable brand names in the subdomain (e.g., 'paypal.com.user-portal-security.xyz').",
          "Open Redirects: Abusing legitimate websites' redirect parameters to bounce the victim to a phishing portal.",
          "Obfuscated Shortlinks: Using services like bit.ly, tinyurl, or firebase dynamic links to hide malicious domains.",
        ],
      },
      {
        heading: "Zone 3: Weaponized Attachments & Hidden Executables",
        body: "Malicious email attachments remain one of the most common ways to install info-stealers, trojans, and ransomware.",
        bulletPoints: [
          "Macro-Enabled Documents: Files ending in `.docm`, `.xlsm`, or `.pptm` asking you to 'Enable Editing' or 'Enable Content' to view a blurred invoice.",
          "Double Extension Tricks: Naming a file `Quarterly_Bonus.pdf.exe` or `Receipt.pdf.vbs`. Windows hides known file extensions by default, making it appear as a safe PDF.",
          "Archive & Container Files: Attackers enclose malware in `.zip`, `.rar`, `.7z`, or `.iso` containers to evade email gateway antivirus engines.",
        ],
      },
    ],
    quiz: [
      {
        id: "m2-q1",
        module: 2,
        question: "You receive an email where the link text displays 'https://www.bankofamerica.com/login', but hovering reveals 'https://bankofamerica.com.secure-signon.biz/login'. What is the true destination domain?",
        options: [
          { id: "a", text: "bankofamerica.com", isCorrect: false },
          { id: "b", text: "secure-signon.biz", isCorrect: true },
          { id: "c", text: "login.bankofamerica.com", isCorrect: false },
          { id: "d", text: "Both domains share the same secure server", isCorrect: false },
        ],
        explanation: "In URL hierarchy, everything before the first single slash ('/') that comes after the protocol is the host. The root domain is the last two segments before the slash: 'secure-signon.biz'. 'bankofamerica.com' is merely a deceptive subdomain.",
        proTip: "Always look at the domain immediately preceding the first single forward slash '/'. That is the actual server receiving your data.",
      },
    ],
  },
  {
    id: "module-3",
    title: "3. Fake Login Pages & Fraudulent Websites",
    subtitle: "Debunk the SSL padlock myth and learn how to identify weaponized credential harvesting portals.",
    summary:
      "Modern phishing landing pages look 100% pixel-identical to real Microsoft 365, Google, Apple, and banking sign-in pages. Learn the forensic differences that expose fraudulent sites.",
    keyPoints: [
      {
        title: "The SSL / HTTPS Padlock Fallacy",
        description: "A padlock icon only means traffic is encrypted — NOT that the website is trustworthy. Over 80% of phishing sites use free SSL certificates.",
        icon: "Lock",
      },
      {
        title: "Adversary-in-the-Middle (AiTM) Proxies",
        description: "Modern phishing platforms (like Evilginx) proxy your real login in real time, capturing both your password AND your MFA session cookies.",
        icon: "Cpu",
      },
      {
        title: "Homoglyphs & Internationalized Domains",
        description: "Attackers use Cyrillic or Greek characters that look identical to Latin letters (e.g., Cyrillic 'а' U+0430 vs Latin 'a' U+0061).",
        icon: "Globe",
      },
    ],
    detailedContent: [
      {
        heading: "Debunking the 'Padlock Means Safe' Myth",
        body: "For decades, users were taught: 'Look for the lock icon in the address bar to ensure safety'. Today, services like Let's Encrypt and Cloudflare issue free, automated SSL certificates in seconds. Criminals obtain valid SSL certificates for their phishing domains.",
        callout: {
          type: "danger",
          title: "Crucial Security Rule",
          text: "HTTPS and the padlock icon guarantee ONLY that no third party is eavesdropping on the connection between your browser and the website. If the website belongs to a cybercriminal, your password is encrypted directly into their hands!",
        },
      },
      {
        heading: "How Credential Harvesting Portals Operate",
        body: "When you land on a fake login page, every keystroke in the username and password fields is sent directly to the attacker's database or Telegram bot. With modern Adversary-in-the-Middle (AiTM) attacks, the phishing server connects to the real service simultaneously, captures your session token, and logs into your account even if you entered an authenticator OTP code.",
        bulletPoints: [
          "Form Action Traps: The page copies the exact visual CSS of Microsoft 365, but the form submission script sends credentials to an external script.",
          "Pre-populated Email Fields: Phishing links often embed your email in base64 within the URL query parameter (`?email=user@company.com`) so the page looks custom-made for you.",
          "Fake Multi-Step Verification: The attacker page prompts for your password, then displays a fake 6-digit MFA code prompt, which is fed instantly to the real login portal.",
        ],
      },
    ],
    quiz: [
      {
        id: "m3-q1",
        module: 3,
        question: "Does the padlock icon (HTTPS) in your web browser's address bar mean a website is legitimate and safe from phishing?",
        options: [
          { id: "a", text: "Yes, web browsers only display the padlock for verified, reputable organizations.", isCorrect: false },
          { id: "b", text: "No. HTTPS only encrypts the connection. Attackers easily obtain free SSL certificates for malicious phishing websites.", isCorrect: true },
          { id: "c", text: "Yes, because phishing sites are technically incapable of supporting SSL certificates.", isCorrect: false },
          { id: "d", text: "Only if the padlock is green.", isCorrect: false },
        ],
        explanation: "SSL/TLS certificates only encrypt the transmission channel. Threat actors easily generate free SSL certificates for fraudulent domains in minutes.",
        proTip: "Never rely on the padlock alone. Always inspect the exact spelling of the domain name in the address bar.",
      },
    ],
  },
  {
    id: "module-4",
    title: "4. Social Engineering Psychology & Criminal Tactics",
    subtitle: "Explore the psychological vulnerabilities cybercriminals exploit to bypass logic and critical thinking.",
    summary:
      "Social engineering does not hack operating systems — it hacks the human operating system. Discover the six psychological levers used to engineer compliance and panic.",
    keyPoints: [
      {
        title: "The Urgency & Fear Mechanism",
        description: "Creating artificial time constraints ('Account terminated in 2 hours!') hijacks logical reasoning and triggers amygdala panic responses.",
        icon: "ClockAlert",
      },
      {
        title: "Authority & Executive Impersonation",
        description: "Employees are conditioned to comply with executive requests (CEOs, Legal Counsel, Audit firms) without asking questions.",
        icon: "UserCheck",
      },
      {
        title: "Baiting & Greed / Curiosity Scenarios",
        description: "Offering unexpected bonuses, holiday gift cards, confidential salary spreadsheets, or lottery winnings to induce reckless clicks.",
        icon: "Gift",
      },
    ],
    detailedContent: [
      {
        heading: "The 6 Psychological Triggers Weaponized by Attackers",
        body: "Cybercriminals leverage principles of human behavior identified by social psychologist Dr. Robert Cialdini to force instinctive compliance.",
        bulletPoints: [
          "1. Urgency & Scarcity: 'Immediate action required within 60 minutes or payroll direct deposits will be cancelled.' Urgency eliminates normal verification habits.",
          "2. Authority (Pretexting): 'I am in a closed-door board meeting with regulators and need you to execute this confidential wire transfer immediately.'",
          "3. Fear & Intimidation: 'Unauthorized login detected from Moscow. Reset password now or your company account will be locked by IT security.'",
          "4. Empathy & Helpfulness: Impersonating a charity during a natural disaster or posing as a stranded executive needing quick mobile recharge cards.",
          "5. Curiosity & Baiting: Dropping files named 'Executive_Salary_Review_2026.xlsx' or 'Layoff_List_Q3.pdf' to exploit workplace curiosity.",
          "6. Social Proof / Conformity: 'All department staff have already completed their security survey; your profile is the only one remaining.'",
        ],
      },
      {
        heading: "Business Email Compromise (BEC) & Vendor Fraud",
        body: "BEC attacks represent over $50 Billion in reported global losses according to the FBI IC3. Unlike malware attacks, BEC uses pure pretexting with no attachments or links.",
        callout: {
          type: "warning",
          title: "The Classic Vendor Bank Diversion",
          text: "An attacker compromises a legitimate supplier's email or creates a lookalike domain. They email accounting: 'Please note our banking details have changed for upcoming Invoice #8492. Remit all future wires to this new account.'",
        },
      },
    ],
    quiz: [
      {
        id: "m4-q1",
        module: 4,
        question: "Why do attackers frequently create extreme artificial urgency (e.g. 'Action required within 15 minutes or your account will be deleted')?",
        options: [
          { id: "a", text: "Because email security software deletes suspicious emails after 15 minutes.", isCorrect: false },
          { id: "b", text: "To induce panic and emotional stress, preventing the victim from pausing to verify or check with colleagues.", isCorrect: true },
          { id: "c", text: "Because web servers restart every 15 minutes.", isCorrect: false },
          { id: "d", text: "It is an automated requirement of email protocols.", isCorrect: false },
        ],
        explanation: "Urgency and fear hijack cognitive faculties, causing victims to prioritize quick resolution over cautious verification.",
        proTip: "Whenever an email demands rapid, urgent action under threat of severe consequence, treat urgency itself as a primary indicator of fraud.",
      },
    ],
  },
  {
    id: "module-5",
    title: "5. Real-World Case Studies & Forensic Breakdowns",
    subtitle: "Examine high-impact historical cyber breaches caused by phishing and social engineering.",
    summary:
      "Study real multi-million dollar corporate disasters — from compromised HVAC vendors to AI-generated voice heists — and discover how small oversights caused catastrophic compromises.",
    keyPoints: [
      {
        title: "Ubiquiti Networks ($46.7 Million BEC)",
        description: "Criminals impersonated the CEO and legal counsel to authorize confidential overseas acquisitions via wire transfer.",
        icon: "Building2",
      },
      {
        title: "Target HVAC Vendor Breach (40 Million Cards)",
        description: "An email phishing attack on a third-party air conditioning contractor provided network credentials to Target's corporate systems.",
        icon: "CreditCard",
      },
      {
        title: "AI Voice Vishing Heist ($243,000)",
        description: "A CEO's voice was synthetically cloned using generative AI to trick a UK energy subsidiary director into an immediate wire transfer.",
        icon: "Mic",
      },
    ],
    detailedContent: [
      {
        heading: "Deep Forensic Analysis of Major Incidents",
        body: "Analyzing historical incidents proves that phishing affects companies with enterprise firewalls and Fortune 500 security budgets when employee awareness fails.",
        bulletPoints: [
          "The Google & Facebook $121M Quanta Computer Scam: A Lithuanian national set up a fake company mimicking Taiwanese hardware manufacturer Quanta Computer. Sent fake invoices and contracts over 2 years, siphoning $99M from Facebook and $23M from Google.",
          "Sony Pictures Entertainment (2014): Spear phishing emails sent to Sony IT administrators disguised as Apple ID verification emails yielded domain administrator credentials, resulting in catastrophic intellectual property theft.",
          "2023 Retool SMS Phishing & MFA Bypass: An attacker sent an SMS masquerading as internal IT about healthcare plan updates. A vishing call followed, prompting an employee for an MFA push token, allowing access to internal admin portals.",
        ],
      },
    ],
    quiz: [
      {
        id: "m5-q1",
        module: 5,
        question: "In the $46.7M Ubiquiti Networks breach, what was the primary failure that enabled the theft?",
        options: [
          { id: "a", text: "An unpatched zero-day exploit in their firewall hardware.", isCorrect: false },
          { id: "b", text: "Finance personnel complied with fake executive email requests without performing out-of-band phone verification.", isCorrect: true },
          { id: "c", text: "A rogue insider in the IT department stole master passwords.", isCorrect: false },
          { id: "d", text: "A hardware keylogger plugged into the CEO's laptop.", isCorrect: false },
        ],
        explanation: "The attack relied on spear-phishing and employee compliance with perceived executive authority. No independent secondary phone verification protocol was enforced before wiring funds.",
        proTip: "Never rely on email alone to verify bank routing changes or high-value wire transfers. Always call a known, trusted phone number.",
      },
    ],
  },
  {
    id: "module-6",
    title: "6. Practical Defense Playbook & Security Hygiene",
    subtitle: "Implement concrete protocols, out-of-band verification, and modern authentication to neutralize attacks.",
    summary:
      "Equip yourself and your organization with battle-tested security protocols: The S.T.O.P. Framework, Hardware MFA (FIDO2), Password Managers, and Immediate Incident Containment.",
    keyPoints: [
      {
        title: "The S.T.O.P. Verification Framework",
        description: "Stop, Think, Observe, Protect. A 4-step cognitive circuit breaker for every unexpected digital request.",
        icon: "ShieldCheck",
      },
      {
        title: "Out-of-Band (OOB) Verification",
        description: "Always verify financial or credential requests via a separate, independently confirmed communication channel.",
        icon: "PhoneCall",
      },
      {
        title: "FIDO2 / Passkeys vs Legacy SMS MFA",
        description: "Why SMS codes and authenticator apps can be phished by AiTM proxies, whereas FIDO2 hardware keys and passkeys are mathematically phishing-resistant.",
        icon: "Key",
      },
    ],
    detailedContent: [
      {
        heading: "The S.T.O.P. Defensive Protocol",
        body: "Adopt the 4-step cognitive reflex whenever you receive an unexpected message:",
        bulletPoints: [
          "S - STOP: Do not click, reply, download, or wire funds immediately. Take a deliberate 5-second pause.",
          "T - THINK: Is this request normal? Why is there sudden urgency? Does this match standard business processes?",
          "O - OBSERVE: Inspect sender headers, hover over links to read the true root domain, examine attachment extensions, and check for tone anomalies.",
          "P - PROTECT: Verify through an independent channel (out-of-band) or report the email to your internal security/SOC team.",
        ],
      },
      {
        heading: "What To Do IF You Clicked a Phishing Link or Entered Credentials",
        body: "Mistakes happen. Immediate incident response containment minimizes damage:",
        callout: {
          type: "danger",
          title: "Immediate 5-Step Incident Response",
          text: "1. Disconnect network (unplug ethernet / turn off Wi-Fi). 2. Immediately change passwords from a separate clean device. 3. Revoke all active login sessions in your account settings. 4. Notify your IT Security Team / SOC immediately without embarrassment. 5. Monitor bank accounts and credit logs.",
        },
      },
    ],
    quiz: [
      {
        id: "m6-q1",
        module: 6,
        question: "What is an 'Out-of-Band' (OOB) verification?",
        options: [
          { id: "a", text: "Replying directly to the suspicious email asking if it is real.", isCorrect: false },
          { id: "b", text: "Contacting the sender using a known, verified phone number or separate trusted platform not provided in the email.", isCorrect: true },
          { id: "c", text: "Running a local antivirus scan on your computer.", isCorrect: false },
          { id: "d", text: "Forwarding the email to all company staff to warn them.", isCorrect: false },
        ],
        explanation: "Out-of-band verification means confirming the request across an independent channel (e.g. calling the vendor using the phone number on last year's verified contract, never the phone number in the suspicious email).",
        proTip: "Never use contact information included inside the suspicious message to verify its authenticity.",
      },
      {
        id: "m6-q2",
        module: 6,
        question: "Why are FIDO2 hardware security keys (e.g., YubiKey) and Passkeys considered 'phishing-resistant' compared to 6-digit SMS/App OTP codes?",
        options: [
          { id: "a", text: "Hardware keys automatically delete phishing emails from your inbox.", isCorrect: false },
          { id: "b", text: "Hardware keys bind cryptographic credentials to the specific browser domain; they will never release credentials to a lookalike phishing URL.", isCorrect: true },
          { id: "c", text: "Hardware keys only work when connected to company Wi-Fi.", isCorrect: false },
          { id: "d", text: "Hardware keys are encrypted with government biometric algorithms.", isCorrect: false },
        ],
        explanation: "FIDO2/WebAuthn protocols perform origin binding. If you are on 'micros0ft.fake-portal.com', your browser recognizes the origin domain does not match 'microsoft.com' and will not sign the cryptographic challenge.",
        proTip: "Upgrade high-risk accounts (email, banking, cloud infrastructure) to passkeys or hardware security keys.",
      },
    ],
  },
];
