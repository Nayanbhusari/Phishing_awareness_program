import React, { useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Smartphone,
  Mail,
  AlertCircle,
  FileCheck,
  RotateCcw,
  Sparkles,
  Key,
  Globe,
  Share2,
} from "lucide-react";

interface ChecklistItem {
  id: string;
  category: "Email" | "Passwords & MFA" | "Mobile & SMS" | "Incident Response";
  title: string;
  description: string;
  actionableStep: string;
  importance: "Mandatory" | "Recommended" | "Advanced";
}

export const SecurityChecklist: React.FC = () => {
  const items: ChecklistItem[] = [
    {
      id: "chk-1",
      category: "Email",
      title: "Inspect Root Domains on Every Unexpected Email",
      description: "Always hover over links to read the actual destination domain before clicking.",
      actionableStep: "Check whether the root domain matches the claimed vendor before typing any passwords.",
      importance: "Mandatory",
    },
    {
      id: "chk-2",
      category: "Email",
      title: "Enforce Out-of-Band (OOB) Verification for Wire or Banking Requests",
      description: "Never change payment details, invoice routing, or execute emergency wire transfers based on an email alone.",
      actionableStep: "Phone the supplier or executive using their known phone number from an independent directory.",
      importance: "Mandatory",
    },
    {
      id: "chk-3",
      category: "Email",
      title: "Beware of Suspicious Attachments (.ISO, .ZIP, .DOCM, .EXE)",
      description: "Macro-enabled office files and disk image containers are weaponized to drop ransomware.",
      actionableStep: "Never click 'Enable Content' or 'Enable Macros' on unexpected documents.",
      importance: "Mandatory",
    },
    {
      id: "chk-4",
      category: "Passwords & MFA",
      title: "Adopt Phishing-Resistant MFA (FIDO2 Keys / Passkeys)",
      description: "Standard SMS and authenticator app codes can be intercepted by modern adversary-in-the-middle reverse proxies.",
      actionableStep: "Upgrade critical accounts (Google, Microsoft 365, GitHub) to Passkeys or YubiKey hardware tokens.",
      importance: "Mandatory",
    },
    {
      id: "chk-5",
      category: "Passwords & MFA",
      title: "Use a Dedicated Password Manager with Unique 16+ Character Passwords",
      description: "Password reuse means a breach on a random gaming forum exposes your corporate email.",
      actionableStep: "Store all credentials in Bitwarden, 1Password, or company vault. Never save passwords in plaintext notes.",
      importance: "Mandatory",
    },
    {
      id: "chk-6",
      category: "Mobile & SMS",
      title: "Treat Urgent SMS Delivery/Bank Alerts with Extreme Caution",
      description: "Mobile browsers truncate long URLs, making fake login screens harder to spot on smartphones.",
      actionableStep: "Instead of clicking SMS links, open your banking or postal app directly from your home screen.",
      importance: "Recommended",
    },
    {
      id: "chk-7",
      category: "Mobile & SMS",
      title: "Never Scan QR Codes in Emails to Authenticate",
      description: "Quishing attacks hide malicious URLs in images to bypass spam filters.",
      actionableStep: "If an email asks you to scan a QR code on your phone to verify login, report it as a scam immediately.",
      importance: "Recommended",
    },
    {
      id: "chk-8",
      category: "Incident Response",
      title: "Disconnect and Report Instantly If You Click a Suspicious Link",
      description: "Rapid reporting within 5 minutes allows IT to isolate session tokens before lateral movement occurs.",
      actionableStep: "Unplug your ethernet / disable Wi-Fi, change your password from a clean device, and notify IT Security immediately.",
      importance: "Mandatory",
    },
  ];

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem("phishing_awareness_checklist");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const updated = {
        ...prev,
        [id]: !prev[id],
      };
      try {
        localStorage.setItem("phishing_awareness_checklist", JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const completedCount = Object.values(checkedIds).filter(Boolean).length;
  const totalCount = items.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const resetChecklist = () => {
    setCheckedIds({});
    try {
      localStorage.removeItem("phishing_awareness_checklist");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-100">
      {/* Header Banner */}
      <div className="mb-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <FileCheck className="w-3.5 h-3.5" />
            <span>Operational Cyber Hygiene Framework</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Security Best Practices & Audit Checklist
          </h1>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            Evaluate your personal and organizational security posture against core anti-phishing defense controls.
          </p>
        </div>

        {/* Progress Card */}
        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl min-w-[200px]">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <span>Defense Hygiene</span>
            <span className="font-bold text-emerald-400 font-mono">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>{completedCount} of {totalCount} Implemented</span>
            <button onClick={resetChecklist} className="text-blue-400 hover:text-blue-300">
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => {
          const isChecked = !!checkedIds[item.id];
          return (
            <div
              key={item.id}
              onClick={() => toggleCheck(item.id)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 flex items-start gap-4 ${
                isChecked
                  ? "bg-slate-900/90 border-emerald-500/50 shadow-md shadow-emerald-500/5"
                  : "bg-slate-900/40 hover:bg-slate-900 border-slate-800 opacity-80"
              }`}
            >
              <div className="mt-0.5 flex-shrink-0">
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                    isChecked
                      ? "bg-emerald-500 border-emerald-400 text-slate-950"
                      : "bg-slate-950 border-slate-700 text-transparent"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                    {item.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      item.importance === "Mandatory"
                        ? "bg-rose-500/20 text-rose-300"
                        : "bg-blue-500/20 text-blue-300"
                    }`}
                  >
                    {item.importance}
                  </span>
                </div>

                <h3 className={`text-sm font-bold ${isChecked ? "text-white" : "text-slate-300"}`}>
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                <div className="text-xs font-medium text-emerald-400 pt-1">
                  <strong>Action: </strong> {item.actionableStep}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
