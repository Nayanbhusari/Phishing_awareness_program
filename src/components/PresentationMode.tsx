import React, { useState, useEffect } from "react";
import { TRAINING_MODULES } from "../data/trainingModules";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Volume2,
  VolumeX,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  FileText,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Lock,
  UserCheck,
  Lightbulb,
} from "lucide-react";

interface SlideData {
  id: string;
  moduleTitle: string;
  slideNumber: number;
  totalSlides: number;
  headline: string;
  subheadline: string;
  category: string;
  contentPoints: string[];
  callout?: {
    type: "warning" | "danger" | "tip" | "info";
    title: string;
    text: string;
  };
  speakerNotes: string;
  interactiveChallenge?: {
    question: string;
    options: { text: string; correct: boolean; explanation: string }[];
  };
}

export const PresentationMode: React.FC = () => {
  // Generate structured slides from training modules
  const slides: SlideData[] = [
    {
      id: "slide-1",
      moduleTitle: "Module 1: Foundations",
      slideNumber: 1,
      totalSlides: 12,
      headline: "The Phishing Landscape: Why 91% of Cyberattacks Start Here",
      subheadline: "Cybercriminals do not bypass security controls — they bypass human psychology.",
      category: "Threat Overview",
      contentPoints: [
        "Phishing is the #1 initial access vector exploited in enterprise ransomware and data breaches.",
        "Attacks have evolved from crude Nigerian prince emails into AI-assisted, hyper-personalized spear phishing.",
        "Modern threat actors weaponize trust, fear, urgency, and workplace authority to force instinctive compliance.",
        "Over 74% of all security breaches involve a human element such as credential theft or phishing clicks.",
      ],
      callout: {
        type: "danger",
        title: "Enterprise Reality Check",
        text: "A single employee click on a compromised attachment can cost an organization an average of $4.45 Million in breach remediation.",
      },
      speakerNotes:
        "Welcome team. Today we are unpacking the mechanics of modern phishing. Emphasize that firewalls and antivirus alone cannot protect an organization if human verification fails.",
    },
    {
      id: "slide-2",
      moduleTitle: "Module 1: Vectors",
      slideNumber: 2,
      totalSlides: 12,
      headline: "The Modern Phishing Spectrum: Beyond Simple Email",
      subheadline: "Attack vectors have fragmented across multiple communication channels.",
      category: "Attack Vectors",
      contentPoints: [
        "Spear Phishing: Tailored attacks targeting specific employees using intelligence from LinkedIn and public records.",
        "Whaling & BEC: Impersonating C-level executives to demand confidential fund transfers or wire updates.",
        "Smishing (SMS): Deceptive mobile texts with package tracking or 2FA alert links that exploit mobile browsing constraints.",
        "Vishing & AI Deepfakes: Phone calls with synthetically cloned executive voices directing urgent accounting wires.",
        "Quishing (QR Codes): Weaponized QR codes that evade email text filters by hiding URLs in images.",
      ],
      callout: {
        type: "warning",
        title: "The Danger of QR Codes (Quishing)",
        text: "Because email scanners analyze HTML text and link tags, QR code images bypass standard URL filters. Never scan login QR codes sent via email.",
      },
      speakerNotes:
        "Highlight that mobile users are 3x more vulnerable to phishing because mobile screens truncate full URLs and hide security headers.",
    },
    {
      id: "slide-3",
      moduleTitle: "Module 2: Suspicious Emails",
      slideNumber: 3,
      totalSlides: 12,
      headline: "Forensic Email Inspection: The 5 Red Flag Zones",
      subheadline: "Every fraudulent message leaves technical and contextual footprints.",
      category: "Email Forensics",
      contentPoints: [
        "Zone 1 (Sender): Look past display names. Inspect the exact domain following the '@' symbol.",
        "Zone 2 (Urgency): High-pressure demands ('Immediate lockout within 2 hours!') designed to induce panic.",
        "Zone 3 (Hyperlinks): Discrepancies between visible anchor text and the actual underlying destination URL.",
        "Zone 4 (Attachments): Macro-enabled files (.docm, .xlsm), disk containers (.iso), or double extensions (.pdf.exe).",
        "Zone 5 (Context): Uncharacteristic tone, generic greetings ('Dear Customer'), or requests for unusual secrecy.",
      ],
      callout: {
        type: "tip",
        title: "The Golden Rule of Email Inspection",
        text: "Always hover before clicking. If the visible text says 'acmecorp.com' but hovering reveals 'acmecorp.net-auth.xyz', it is 100% malicious.",
      },
      speakerNotes:
        "Guide the audience through the 5 zones. Remind them that display names can be typed as anything by anyone in standard mail protocols.",
      interactiveChallenge: {
        question: "Which of the following sender addresses is MOST suspicious for an internal IT notification?",
        options: [
          { text: "helpdesk@company.com", correct: false, explanation: "Legitimate internal domain." },
          { text: "it-support@company-servicedesk.top", correct: true, explanation: "Correct! Uses lookalike hyphenated domain with disposable .top TLD." },
          { text: "security-alerts@company.com", correct: false, explanation: "Standard internal address." },
        ],
      },
    },
    {
      id: "slide-4",
      moduleTitle: "Module 2: Hyperlinks",
      slideNumber: 4,
      totalSlides: 12,
      headline: "Deconstructing Complex URLs: Subdomain Spoofing",
      subheadline: "Learn how attackers hide malicious domains behind legitimate brand names.",
      category: "URL Mechanics",
      contentPoints: [
        "URL Hierarchy Rule: Read backwards from the first single forward slash ('/') after the protocol.",
        "Subdomain Trap: In 'https://login.microsoft.com.account-verify.net/auth', the real root domain is 'account-verify.net'.",
        "Punycode & Homoglyphs: Substituting Cyrillic 'а' (U+0430) for Latin 'a' (U+0061) to create visual twins (paypаl.com).",
        "URL Shorteners: Attackers hide malicious landing pages behind bit.ly, tinyurl, or cloud redirectors.",
      ],
      callout: {
        type: "info",
        title: "URL Anatomy Formula",
        text: "[Protocol: https://] + [Subdomain: login.microsoft.com.] + [ROOT DOMAIN: evil-harvest.com] + [Path: /login.php]",
      },
      speakerNotes:
        "Walk through the anatomy formula. Show that just because 'microsoft.com' appears in the first half of the string, it is only a subdomain controlled by the owner of the root domain.",
    },
    {
      id: "slide-5",
      moduleTitle: "Module 3: Fake Websites",
      slideNumber: 5,
      totalSlides: 12,
      headline: "The SSL Padlock Myth & Fake Login Portals",
      subheadline: "HTTPS only encrypts data in transit — it does NOT verify the morality of the website owner.",
      category: "Web Security",
      contentPoints: [
        "Over 83% of active phishing portals now use valid SSL/TLS certificates with padlock icons.",
        "Attackers obtain free, automated SSL certificates in seconds from Let's Encrypt and Cloudflare.",
        "If you enter your password on an HTTPS phishing website, your credentials are encrypted directly into criminal hands.",
        "Adversary-in-the-Middle (AiTM) proxies intercept both passwords AND multi-factor session cookies simultaneously.",
      ],
      callout: {
        type: "danger",
        title: "Never Rely on the Padlock",
        text: "The padlock icon confirms your connection is encrypted; it does NOT confirm the site is genuine. Always inspect the exact domain name in the address bar.",
      },
      speakerNotes:
        "This is a common misconception among staff. Debunk the old advice that the padlock guarantees safety.",
    },
    {
      id: "slide-6",
      moduleTitle: "Module 4: Social Engineering",
      slideNumber: 6,
      totalSlides: 12,
      headline: "The Psychological Triggers of Social Engineering",
      subheadline: "How cybercriminals manipulate human cognitive shortcuts to bypass logical thinking.",
      category: "Human Psychology",
      contentPoints: [
        "1. Urgency & Scarcity: 'Account terminated in 60 minutes!' creates panic and suppresses rational skepticism.",
        "2. Authority (Executive Impersonation): Employees are naturally conditioned to obey executive figures without question.",
        "3. Fear & Intimidation: Warnings of legal action, HR disciplinary audits, or tax fraud penalties.",
        "4. Greed & Curiosity: Unsolicited bonus announcements, executive salary leaks, or surprise gift cards.",
        "5. Empathy & Helpfulness: Exploiting compassion during natural disasters or impersonating a colleague in distress.",
      ],
      callout: {
        type: "warning",
        title: "The Emotional Circuit Breaker",
        text: "Whenever an unexpected digital communication triggers a spike of fear, excitement, or panic, STOP. That emotional spike is the attacker's primary weapon.",
      },
      speakerNotes:
        "Remind the audience that intelligence does not make someone immune to social engineering. High-stress environments make anyone vulnerable.",
    },
    {
      id: "slide-7",
      moduleTitle: "Module 4: BEC Scams",
      slideNumber: 7,
      totalSlides: 12,
      headline: "Business Email Compromise (BEC) & Vendor Fraud",
      subheadline: "The $50 Billion global threat that uses no malware, zero links, and pure pretexting.",
      category: "Enterprise Threat",
      contentPoints: [
        "FBI IC3 reports BEC accounts for over $50 Billion in cumulative global losses.",
        "The Vendor Bank Diversion: Attackers compromise a legitimate supplier's inbox or create lookalike domains.",
        "They submit urgent requests updating banking ACH/wire details for upcoming high-value invoice payments.",
        "Because the communication references real project names and real invoice numbers, accounting staff frequently wire funds without secondary checks.",
      ],
      callout: {
        type: "danger",
        title: "Mandatory Control Requirement",
        text: "Never change vendor bank account or routing details based on email requests alone. Out-of-Band (voice phone call) verification is mandatory.",
      },
      speakerNotes:
        "Share that BEC is responsible for far more financial loss than ransomware every single year.",
    },
    {
      id: "slide-8",
      moduleTitle: "Module 5: Real Case Studies",
      slideNumber: 8,
      totalSlides: 12,
      headline: "Case Study: The $46.7M Ubiquiti Networks Whaling Heist",
      subheadline: "How executive impersonation drained millions from a leading tech enterprise.",
      category: "Case Study",
      contentPoints: [
        "Attackers registered lookalike executive domains and impersonated Ubiquiti's CEO and legal counsel.",
        "Emails instructed accounting staff to process confidential overseas wires for an urgent company acquisition.",
        "Because the emails demanded extreme confidentiality under an NDA, finance employees did not consult colleagues.",
        "14 wire transfers totaling $46.7M were processed before an outside banking partner raised the alarm.",
      ],
      callout: {
        type: "info",
        title: "Root Vulnerability",
        text: "Lack of mandatory dual-authorization and absence of out-of-band phone verification for multi-million dollar wires.",
      },
      speakerNotes:
        "Walk through the Ubiquiti breach. Emphasize that culture plays a huge role — employees must feel empowered to verify executive requests without fear of reprimand.",
    },
    {
      id: "slide-9",
      moduleTitle: "Module 5: Supply Chain",
      slideNumber: 9,
      totalSlides: 12,
      headline: "Case Study: Target's $200M HVAC Vendor Breach",
      subheadline: "How a phishing email sent to an air conditioning contractor breached 40 million credit cards.",
      category: "Case Study",
      contentPoints: [
        "Attackers phished Fazio Mechanical Services (an HVAC contractor) with Citadel malware via email.",
        "Stole the contractor's credentials for Target's third-party vendor billing portal.",
        "Because the vendor portal was not isolated from internal POS networks, attackers pivoted directly into retail cash registers.",
        "Over 40 million credit/debit cards and 70 million customer records were exfiltrated.",
      ],
      callout: {
        type: "warning",
        title: "Supply Chain Lesson",
        text: "Third-party vendors and contractors are prime targets. All external portals require phishing-resistant MFA.",
      },
      speakerNotes:
        "Explain how lateral movement works once attackers gain an initial foothold via vendor credentials.",
    },
    {
      id: "slide-10",
      moduleTitle: "Module 6: Defense Playbook",
      slideNumber: 10,
      totalSlides: 12,
      headline: "The S.T.O.P. Verification Framework",
      subheadline: "A 4-step cognitive circuit breaker for every unexpected digital request.",
      category: "Defensive Protocol",
      contentPoints: [
        "S - STOP: Do not click, reply, download, or wire funds immediately. Pause for 5 seconds.",
        "T - THINK: Is this normal? Why is there sudden urgency? Does this match standard business processes?",
        "O - OBSERVE: Inspect sender headers, hover over links to read the true root domain, examine attachment extensions.",
        "P - PROTECT: Perform Out-of-Band verification on a known phone number, or report the email to IT Security.",
      ],
      callout: {
        type: "tip",
        title: "Out-of-Band (OOB) Verification Rule",
        text: "Always call the sender using a phone number from an independent physical contract or internal company directory — NEVER use the phone number printed in the suspicious email!",
      },
      speakerNotes:
        "Encourage staff to memorize the S.T.O.P. acronym as an instinct whenever they open email.",
    },
    {
      id: "slide-11",
      moduleTitle: "Module 6: Modern Authentication",
      slideNumber: 11,
      totalSlides: 12,
      headline: "Phishing-Resistant MFA: FIDO2 & Passkeys",
      subheadline: "Why SMS codes and authenticator apps are vulnerable, and how Passkeys neutralize attacks.",
      category: "Authentication",
      contentPoints: [
        "Legacy MFA (SMS / App OTP): Vulnerable to Adversary-in-the-Middle (AiTM) phishing proxies that relay codes in real time.",
        "MFA Fatigue (Push Bombing): Attackers spam employees with dozens of push notifications at 2:00 AM until they click 'Approve'.",
        "FIDO2 Hardware Keys & Passkeys: Enforce cryptographic origin binding.",
        "If you are on 'fake-login.com', your browser mathematically refuses to sign the challenge because the domain origin does not match.",
      ],
      callout: {
        type: "info",
        title: "The Ultimate Anti-Phishing Tech",
        text: "Passkeys and FIDO2 hardware keys (like YubiKey) are mathematically immune to credential phishing.",
      },
      speakerNotes:
        "Explain the difference between legacy shared-secret MFA (SMS/OTP) and cryptographic public-key authentication (FIDO2/Passkeys).",
    },
    {
      id: "slide-12",
      moduleTitle: "Module 6: Incident Response",
      slideNumber: 12,
      totalSlides: 12,
      headline: "Incident Containment: What to Do IF You Clicked",
      subheadline: "Speed is critical. Rapid reporting prevents a minor mistake from becoming a corporate disaster.",
      category: "Response Protocol",
      contentPoints: [
        "Step 1: Immediately disconnect device from the network (unplug Ethernet cable or turn off Wi-Fi).",
        "Step 2: From a separate, clean device, immediately change your password.",
        "Step 3: Revoke all active login sessions in your account security portal.",
        "Step 4: Report the incident to your IT Security / SOC team immediately. There is zero penalty for honest, rapid reporting.",
        "Step 5: Document any details you remember (what was downloaded, what credentials were typed).",
      ],
      callout: {
        type: "danger",
        title: "No-Blame Security Culture",
        text: "Reporting a click within 5 minutes allows IT to isolate tokens and block lateral movement before ransomware is deployed. Never hide a click.",
      },
      speakerNotes:
        "End the presentation on an empowering note. Emphasize that reporting mistakes immediately makes employees the front-line heroes of organizational defense.",
    },
  ];

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<{ selectedIndex: number; answered: boolean } | null>(null);

  const currentSlide = slides[currentSlideIndex];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") {
        if (currentSlideIndex < slides.length - 1) {
          setCurrentSlideIndex((prev) => prev + 1);
          setQuizAnswer(null);
        }
      } else if (e.key === "ArrowLeft") {
        if (currentSlideIndex > 0) {
          setCurrentSlideIndex((prev) => prev - 1);
          setQuizAnswer(null);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlideIndex, slides.length]);

  const [speechError, setSpeechError] = useState<string | null>(null);

  // Audio speech narration
  const toggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeechError("Audio narration is not supported in this browser mode.");
      setTimeout(() => setSpeechError(null), 3500);
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      try {
        window.speechSynthesis.cancel();
        const textToRead = `${currentSlide.headline}. ${currentSlide.subheadline}. Key points: ${currentSlide.contentPoints.join(". ")}.`;
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      } catch (err) {
        setIsSpeaking(false);
        setSpeechError("Audio narration unavailable.");
        setTimeout(() => setSpeechError(null), 3000);
      }
    }
  };

  // Stop speech on slide change
  useEffect(() => {
    if (isSpeaking && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    setQuizAnswer(null);
  }, [currentSlideIndex]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Top Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md text-white">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-blue-500/20 border border-blue-500/30 text-blue-300 font-mono text-xs font-semibold">
            SLIDE {currentSlide.slideNumber} OF {currentSlide.totalSlides}
          </span>
          <span className="text-sm font-medium text-slate-300 hidden sm:inline">{currentSlide.moduleTitle}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Audio narration button */}
          <button
            onClick={toggleSpeech}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isSpeaking
                ? "bg-amber-500/20 border-amber-500/40 text-amber-300 animate-pulse"
                : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300"
            }`}
            title="Read slide aloud"
          >
            {isSpeaking ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4 text-slate-400" />}
            <span>{isSpeaking ? "Mute Audio" : "Listen Narration"}</span>
          </button>

          {/* Speaker notes toggle */}
          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showNotes
                ? "bg-blue-600 border-blue-500 text-white"
                : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Presenter Notes</span>
          </button>

          {/* Slide navigation buttons */}
          <div className="flex items-center ml-2 border-l border-slate-800 pl-3 gap-1">
            <button
              disabled={currentSlideIndex === 0}
              onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200"
              title="Previous Slide (Left Arrow)"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              disabled={currentSlideIndex === slides.length - 1}
              onClick={() => setCurrentSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200"
              title="Next Slide (Right Arrow or Space)"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Stage */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden text-slate-100 min-h-[540px] flex flex-col justify-between">
        {/* Subtle background glow */}
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-24 -bottom-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Slide Header */}
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              {currentSlide.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">{currentSlide.moduleTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2 leading-tight">
            {currentSlide.headline}
          </h2>
          <p className="text-base text-slate-300 font-normal leading-relaxed max-w-3xl">
            {currentSlide.subheadline}
          </p>
        </div>

        {/* Slide Body Content */}
        <div className="relative z-10 my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Key Bullet Points */}
          <div className="lg:col-span-7 space-y-3">
            {currentSlide.contentPoints.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>

          {/* Right Column: Callout Box or Interactive Quick Challenge */}
          <div className="lg:col-span-5 space-y-4">
            {currentSlide.callout && (
              <div
                className={`p-4 rounded-xl border ${
                  currentSlide.callout.type === "danger"
                    ? "bg-rose-950/30 border-rose-500/30 text-rose-200"
                    : currentSlide.callout.type === "warning"
                    ? "bg-amber-950/30 border-amber-500/30 text-amber-200"
                    : currentSlide.callout.type === "tip"
                    ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-200"
                    : "bg-blue-950/30 border-blue-500/30 text-blue-200"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
                  {currentSlide.callout.type === "danger" && <AlertTriangle className="w-4 h-4 text-rose-400" />}
                  {currentSlide.callout.type === "warning" && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                  {currentSlide.callout.type === "tip" && <Lightbulb className="w-4 h-4 text-emerald-400" />}
                  {currentSlide.callout.type === "info" && <Sparkles className="w-4 h-4 text-blue-400" />}
                  <span>{currentSlide.callout.title}</span>
                </div>
                <p className="text-xs leading-relaxed opacity-90">{currentSlide.callout.text}</p>
              </div>
            )}

            {/* Embedded Mini-Challenge if available */}
            {currentSlide.interactiveChallenge && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-200">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">
                  <HelpCircle className="w-4 h-4" />
                  <span>Checkpoint Challenge</span>
                </div>
                <p className="text-xs font-medium text-slate-200 mb-3">
                  {currentSlide.interactiveChallenge.question}
                </p>
                <div className="space-y-2">
                  {currentSlide.interactiveChallenge.options.map((opt, i) => {
                    const isSelected = quizAnswer?.selectedIndex === i;
                    return (
                      <button
                        key={i}
                        onClick={() => setQuizAnswer({ selectedIndex: i, answered: true })}
                        className={`w-full text-left p-2.5 rounded-lg text-xs transition-colors border ${
                          quizAnswer?.answered
                            ? opt.correct
                              ? "bg-emerald-950/40 border-emerald-500 text-emerald-300 font-semibold"
                              : isSelected
                              ? "bg-rose-950/40 border-rose-500 text-rose-300"
                              : "bg-slate-900 border-slate-800 text-slate-400 opacity-60"
                            : "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300"
                        }`}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
                {quizAnswer?.answered && (
                  <div className="mt-3 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
                    <p className="text-slate-300 leading-relaxed">
                      {currentSlide.interactiveChallenge.options[quizAnswer.selectedIndex].explanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Slide Footer with Timeline Dots & Progress */}
        <div className="relative z-10 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          {/* Carousel Step Dots */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlideIndex
                    ? "w-6 bg-blue-500 shadow-sm shadow-blue-500/50"
                    : "w-2 bg-slate-800 hover:bg-slate-700"
                }`}
                title={`Go to Slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">Use Arrow Keys (← / →) or Spacebar to navigate</span>
            <button
              onClick={() => {
                if (currentSlideIndex < slides.length - 1) {
                  setCurrentSlideIndex((prev) => prev + 1);
                } else {
                  setCurrentSlideIndex(0);
                }
              }}
              className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <span>{currentSlideIndex < slides.length - 1 ? "Next Slide" : "Restart Presentation"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Speaker Notes Drawer */}
      {showNotes && (
        <div className="mt-4 p-5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-slate-400">
              <FileText className="w-4 h-4 text-blue-400" />
              <span>Presenter & Instructor Notes</span>
            </div>
            <button
              onClick={() => setShowNotes(false)}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              Close
            </button>
          </div>
          <p className="text-sm font-mono text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
            {currentSlide.speakerNotes}
          </p>
        </div>
      )}
    </div>
  );
};
