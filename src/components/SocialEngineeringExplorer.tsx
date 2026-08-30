import React, { useState } from "react";
import {
  Brain,
  ClockAlert,
  UserCheck,
  Gift,
  HeartHandshake,
  Search,
  Users,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  PhoneCall,
  Mail,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

interface SocialTactic {
  id: string;
  name: string;
  psychologicalDriver: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  howItWorks: string;
  realWorldLure: {
    channel: "Email" | "SMS" | "Phone Call (Vishing)" | "In-Person";
    sender: string;
    messageText: string;
  };
  whyVictimsComply: string[];
  defensiveCountermeasure: string;
}

export const SocialEngineeringExplorer: React.FC = () => {
  const tactics: SocialTactic[] = [
    {
      id: "urgency-fear",
      name: "1. Artificial Urgency & Fear Induction",
      psychologicalDriver: "Amygdala hijack & panic suppression of analytical reasoning",
      icon: ClockAlert,
      color: "from-rose-600 to-red-500",
      howItWorks:
        "The attacker presents an immediate threat (account suspension, legal lawsuit, payroll cancellation) with a tight countdown (e.g. 15 minutes), forcing the victim to act before thinking critically.",
      realWorldLure: {
        channel: "Email",
        sender: "Security Alert Desk <alerts@acme-cloud-sec.top>",
        messageText:
          "CRITICAL NOTICE: Unauthorized login attempt from St. Petersburg detected. Your Single Sign-On profile will be terminated in 30 minutes unless you re-authenticate your identity token immediately at the link below.",
      },
      whyVictimsComply: [
        "Fear of workplace disruption or losing access to vital work tools.",
        "Time pressure causes tunnel vision and prevents secondary consultation with IT.",
        "Emotional desire to quickly resolve the anxiety-inducing notification.",
      ],
      defensiveCountermeasure:
        "Treat sudden artificial urgency as an immediate red flag. Stop for 10 seconds. Legitimate enterprise systems do not terminate employee accounts on 30-minute notice without prior IT notification.",
    },
    {
      id: "authority-pretexting",
      name: "2. Executive Authority Impersonation (BEC)",
      psychologicalDriver: "Social deference to organizational hierarchy & fear of insubordination",
      icon: UserCheck,
      color: "from-amber-600 to-orange-500",
      howItWorks:
        "Attacker impersonates a CEO, Board Director, or General Counsel. They request urgent, highly confidential tasks (wiring money, purchasing gift cards, emailing W2 forms) under the guise of an emergency acquisition.",
      realWorldLure: {
        channel: "Email",
        sender: "CEO Richard Sterling <ceo.sterling@privatemail-exec.com>",
        messageText:
          "Sarah, I am in a closed-door SEC meeting right now and cannot take calls. I need you to remit an emergency legal retainer of $85,000 to our acquisition escrow account by 11:00 AM. Do not discuss this with the team until our official announcement.",
      },
      whyVictimsComply: [
        "Desire to impress top leadership and be seen as highly reliable.",
        "Fear of reprimand or slowing down a high-stakes corporate deal.",
        "Demands for secrecy discourage cross-checking with other managers.",
      ],
      defensiveCountermeasure:
        "Enforce strict Out-of-Band (OOB) verification. Always phone the executive using their verified internal directory number before moving funds, regardless of perceived urgency.",
    },
    {
      id: "greed-baiting",
      name: "3. Greed, Curiosity & Reward Baiting",
      psychologicalDriver: "Anticipation of unexpected reward or fear of missing out (FOMO)",
      icon: Gift,
      color: "from-emerald-600 to-teal-500",
      howItWorks:
        "Attackers offer unsolicited financial rewards (surprise holiday bonus, employee appreciation gift cards, crypto airdrops) or drop files named 'Executive_Salaries_2026.xlsx' to bait clicks.",
      realWorldLure: {
        channel: "Email",
        sender: "Employee Benefits <rewards@acme-gift-portal.com>",
        messageText:
          "Congratulations! In recognition of your outstanding performance in Q2, executive leadership has awarded you a $250 Amazon Digital Gift Card. Click here to claim your reward code before it expires on Friday.",
      },
      whyVictimsComply: [
        "Positive excitement lowers natural suspicion thresholds.",
        "Workplace curiosity (e.g. wanting to see peer compensation data).",
        "Small friction (just logging in) seems worth the perceived reward.",
      ],
      defensiveCountermeasure:
        "If an unexpected reward or confidential document arrives out of nowhere, assume it is malicious. Verify with HR through official corporate channels.",
    },
    {
      id: "empathy-charity",
      name: "4. Empathy & Crisis Exploitation",
      psychologicalDriver: "Human compassion, natural urge to assist, and moral duty",
      icon: HeartHandshake,
      color: "from-purple-600 to-indigo-500",
      howItWorks:
        "Attacker exploits natural disasters, humanitarian crises, or poses as a stranded coworker needing quick financial help or gift cards to buy supplies.",
      realWorldLure: {
        channel: "SMS",
        sender: "+1 (555) 019-2831",
        messageText:
          "Hi team, this is Dave from Sales. My flight is stranded in Chicago due to the snowstorm and my corporate card is declining. Can someone email me 4 x $100 Apple gift cards for airport client vouchers? I will expense it on Monday.",
      },
      whyVictimsComply: [
        "Reluctance to appear heartless or unhelpful to a teammate in distress.",
        "Appeals to common human solidarity during emergencies.",
      ],
      defensiveCountermeasure:
        "Never purchase gift cards or send money based on SMS or unverified emails. Call the employee directly to verify.",
    },
    {
      id: "social-proof",
      name: "5. Social Proof & Herd Conformity",
      psychologicalDriver: "Desire to conform with peer behavior and avoid being an outlier",
      icon: Users,
      color: "from-blue-600 to-cyan-500",
      howItWorks:
        "The message claims that 95% of your department or all other coworkers have already completed a required action, making you feel negligent.",
      realWorldLure: {
        channel: "Email",
        sender: "Corporate Compliance <survey-admin@employee-feedback.net>",
        messageText:
          "Reminder: 48 out of 50 members in your division have already completed the 2026 Workplace Diversity & Ethics Certification. Your profile is currently listed as non-compliant. Complete it now.",
      },
      whyVictimsComply: [
        "Nobody wants to be the single employee flagged for non-compliance on an executive dashboard.",
        "Assuming that because others supposedly did it, the link must be safe.",
      ],
      defensiveCountermeasure:
        "Do not trust claimed participation stats in unverified emails. Access mandatory compliance portals directly from your company intranet dashboard.",
    },
  ];

  const [selectedTacticId, setSelectedTacticId] = useState<string>(tactics[0].id);
  const activeTactic = tactics.find((t) => t.id === selectedTacticId) || tactics[0];
  const Icon = activeTactic.icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-100">
      {/* Header Banner */}
      <div className="mb-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Brain className="w-3.5 h-3.5" />
          <span>Behavioral Cybersecurity Psychology</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Social Engineering Psychology & Attack Vectors
        </h1>
        <p className="text-slate-300 text-sm mt-1 max-w-3xl leading-relaxed">
          Cybercriminals exploit human cognitive shortcuts rather than cryptographic vulnerabilities. Explore the psychological levers used to engineer compliance and discover how to build cognitive firewalls.
        </p>
      </div>

      {/* Tactic Selector Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
        {tactics.map((t) => {
          const TIcon = t.icon;
          const isSelected = t.id === selectedTacticId;
          return (
            <button
              key={t.id}
              onClick={() => setSelectedTacticId(t.id)}
              className={`p-4 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? "bg-slate-800 border-blue-500 shadow-lg shadow-blue-500/10 text-white"
                  : "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300"
              }`}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${t.color} text-white shadow-sm`}>
                  <TIcon className="w-4 h-4" />
                </div>
                <span className="font-bold text-xs leading-snug line-clamp-1">{t.name.split(". ")[1]}</span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">{t.psychologicalDriver}</p>
            </button>
          );
        })}
      </div>

      {/* Deep-Dive Tactic Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-start justify-between flex-wrap gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${activeTactic.color} text-white shadow-md`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{activeTactic.name}</h2>
                <p className="text-xs sm:text-sm text-slate-400 font-medium">{activeTactic.psychologicalDriver}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mechanism & Real-World Lure Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: How It Works & Compliance Factors */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
                Psychological Manipulation Mechanics
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{activeTactic.howItWorks}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                Why Human Brains Fall for This
              </h3>
              <div className="space-y-2">
                {activeTactic.whyVictimsComply.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    <span className="leading-relaxed">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Simulated Attack Payload */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Real-World Payload Anatomy ({activeTactic.realWorldLure.channel})</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                  High Threat
                </span>
              </div>
              <div className="text-xs text-slate-400 font-mono mb-2">Sender: {activeTactic.realWorldLure.sender}</div>
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200 font-mono leading-relaxed select-all">
                "{activeTactic.realWorldLure.messageText}"
              </div>
            </div>

            {/* Defensive Countermeasure Pill */}
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Cognitive Defense Countermeasure</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-emerald-100 opacity-95">
                {activeTactic.defensiveCountermeasure}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
