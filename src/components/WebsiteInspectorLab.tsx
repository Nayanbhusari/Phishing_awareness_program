import React, { useState } from "react";
import { WEBSITE_COMPARISONS } from "../data/websiteComparisons";
import { WebsiteComparison } from "../types";
import {
  Globe,
  Lock,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Eye,
  Info,
  Layers,
  ArrowRight,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export const WebsiteInspectorLab: React.FC = () => {
  const [selectedSiteId, setSelectedSiteId] = useState<string>(WEBSITE_COMPARISONS[0].id);
  const [viewMode, setViewMode] = useState<"side-by-side" | "diff">("side-by-side");
  const [showCertificateModal, setShowCertificateModal] = useState<"legit" | "phish" | null>(null);

  const activeComparison = WEBSITE_COMPARISONS.find((w) => w.id === selectedSiteId) || WEBSITE_COMPARISONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-100">
      {/* Header Banner */}
      <div className="mb-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Globe className="w-3.5 h-3.5" />
          <span>Interactive URL & Domain Anatomy Lab</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Fake Login Pages & Fraudulent Website Inspector
        </h1>
        <p className="text-slate-300 text-sm mt-1 max-w-3xl leading-relaxed">
          Learn how attackers construct visual duplicates of Microsoft 365, PayPal, and Google login pages, abuse subdomains, obtain free SSL padlock certificates, and harvest corporate credentials.
        </p>
      </div>

      {/* Target Brand Selector Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar mb-6">
        {WEBSITE_COMPARISONS.map((site) => (
          <button
            key={site.id}
            onClick={() => setSelectedSiteId(site.id)}
            className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm border transition-all duration-150 whitespace-nowrap ${
              selectedSiteId === site.id
                ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/20"
                : "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300"
            }`}
          >
            <span>{site.brand}</span>
          </button>
        ))}
      </div>

      {/* URL Domain Anatomy Deep Dive Dissector Card */}
      <div className="mb-8 p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 font-bold text-sm text-white">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Interactive URL Structure Dissection: Fraudulent vs Legitimate</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">Formula: [Protocol] + [Subdomain] + [ROOT DOMAIN] + [TLD] + [Path]</span>
        </div>

        {/* Fraudulent URL Anatomy Colored Pills */}
        <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30 space-y-2">
          <div className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Fraudulent Phishing URL Anatomy (Notice where the ROOT domain actually sits!):</span>
          </div>
          <div className="flex items-center flex-wrap gap-1 font-mono text-xs overflow-x-auto py-1">
            <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700" title="Protocol">
              {activeComparison.fraudulent.domainAnatomy.protocol}
            </span>
            <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30" title="Deceptive Subdomain Pretext">
              {activeComparison.fraudulent.domainAnatomy.subdomain}.
            </span>
            <span className="px-2 py-1 rounded bg-rose-500 text-white font-bold shadow-sm shadow-rose-500/40" title="ACTUAL ROOT DOMAIN (Receives data)">
              {activeComparison.fraudulent.domainAnatomy.domainName}
            </span>
            <span className="px-2 py-1 rounded bg-rose-500/30 text-rose-200 border border-rose-500/40 font-bold" title="Top Level Domain">
              {activeComparison.fraudulent.domainAnatomy.tld}
            </span>
            <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700" title="Path / Resource">
              {activeComparison.fraudulent.domainAnatomy.path}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            ⚠️ <strong className="text-rose-400">Trap:</strong> Attackers put <code className="text-amber-300">{activeComparison.fraudulent.domainAnatomy.subdomain}</code> in the subdomain to fool users into reading the left side of the string. The actual computer server is <code className="text-white font-bold">{activeComparison.fraudulent.domainAnatomy.domainName}{activeComparison.fraudulent.domainAnatomy.tld}</code>.
          </p>
        </div>

        {/* Legitimate URL Anatomy Colored Pills */}
        <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-2">
          <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Official Legitimate URL Anatomy:</span>
          </div>
          <div className="flex items-center flex-wrap gap-1 font-mono text-xs overflow-x-auto py-1">
            <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
              {activeComparison.legitimate.domainAnatomy.protocol}
            </span>
            <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
              {activeComparison.legitimate.domainAnatomy.subdomain}.
            </span>
            <span className="px-2 py-1 rounded bg-emerald-500 text-slate-950 font-black shadow-sm shadow-emerald-500/40">
              {activeComparison.legitimate.domainAnatomy.domainName}
            </span>
            <span className="px-2 py-1 rounded bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 font-bold">
              {activeComparison.legitimate.domainAnatomy.tld}
            </span>
            <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
              {activeComparison.legitimate.domainAnatomy.path}
            </span>
          </div>
        </div>
      </div>

      {/* Side-by-Side Browser Portal Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Card 1: Official Legitimate Portal */}
        <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
          {/* Simulated Browser Address Bar */}
          <div>
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 font-mono text-xs text-slate-300 flex items-center justify-between gap-2 overflow-hidden">
                <div className="flex items-center gap-1.5 truncate">
                  <Lock className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span className="text-emerald-400 font-bold truncate">{activeComparison.legitimate.url}</span>
                </div>
                <button
                  onClick={() => setShowCertificateModal("legit")}
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded flex-shrink-0"
                >
                  Inspect Certificate
                </button>
              </div>
            </div>

            {/* Portal Body Mockup */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Official Verified Portal
                </span>
                <span className="text-xs text-slate-400">{activeComparison.brand}</span>
              </div>

              <h3 className="font-bold text-lg text-white">{activeComparison.legitimate.pageTitle}</h3>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
                {activeComparison.legitimate.screenshotDescription}
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Security Characteristics:</h4>
                {activeComparison.legitimate.visualTraits.map((trait, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{trait}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-950/60 border-t border-slate-800 text-xs text-emerald-400 font-medium flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Trusted Origin Domain — Safe for Authentication</span>
          </div>
        </div>

        {/* Card 2: Fraudulent Phishing Portal */}
        <div className="bg-slate-900 border border-rose-500/40 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
          {/* Simulated Browser Address Bar */}
          <div>
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <div className="flex-1 bg-slate-900 border border-rose-500/50 rounded-lg px-3 py-1.5 font-mono text-xs text-slate-300 flex items-center justify-between gap-2 overflow-hidden">
                <div className="flex items-center gap-1.5 truncate">
                  <Lock className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" title="Valid HTTPS SSL Padlock (Deceptive!)" />
                  <span className="text-rose-300 font-bold truncate">{activeComparison.fraudulent.url}</span>
                </div>
                <button
                  onClick={() => setShowCertificateModal("phish")}
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded flex-shrink-0"
                >
                  Inspect Certificate
                </button>
              </div>
            </div>

            {/* Portal Body Mockup */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  ⚠️ Weaponized Phishing Portal
                </span>
                <span className="text-xs font-mono text-rose-400 font-bold">{activeComparison.fraudulent.attackType}</span>
              </div>

              <h3 className="font-bold text-lg text-white">{activeComparison.fraudulent.pageTitle}</h3>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
                {activeComparison.fraudulent.screenshotDescription}
              </p>

              {activeComparison.fraudulent.homoglyphDetails && (
                <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs">
                  <strong>Homoglyph Detection:</strong> {activeComparison.fraudulent.homoglyphDetails}
                </div>
              )}

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400">Forensic Red Flags:</h4>
                {activeComparison.fraudulent.redFlags.map((flag, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>{flag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 bg-rose-950/40 border-t border-rose-500/30 text-xs text-rose-300 font-semibold flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <span>DO NOT ENTER CREDENTIALS — Data Sent to Attacker Database</span>
          </div>
        </div>
      </div>

      {/* SSL Certificate Inspector Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 text-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-400" />
                <span>SSL / TLS Certificate Inspector</span>
              </h3>
              <button
                onClick={() => setShowCertificateModal(null)}
                className="text-slate-400 hover:text-white text-xs px-2 py-1 bg-slate-800 rounded"
              >
                Close
              </button>
            </div>

            {showCertificateModal === "legit" ? (
              <div className="space-y-3 font-mono text-xs bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="text-emerald-400 font-bold text-sm">✓ High-Assurance Corporate SSL Certificate</div>
                <div>Issued To: {activeComparison.brand}</div>
                <div>Issued By: {activeComparison.legitimate.sslIssuer}</div>
                <div>Protocol: TLS 1.3 / 256-bit AES</div>
                <div>Status: Valid, Organization Verified (OV/EV)</div>
              </div>
            ) : (
              <div className="space-y-3 font-mono text-xs bg-slate-950 p-4 rounded-xl border border-rose-500/40">
                <div className="text-amber-400 font-bold text-sm">⚠️ Free Automated Domain-Validated (DV) Certificate</div>
                <div>Issued To: {activeComparison.fraudulent.domainAnatomy.domainName}{activeComparison.fraudulent.domainAnatomy.tld}</div>
                <div>Issued By: {activeComparison.fraudulent.sslIssuer}</div>
                <div>Validation Level: Domain-Validation Only (No identity check performed)</div>
                <p className="text-slate-300 font-sans text-xs pt-2">
                  <strong>Why does this look secure?</strong> Let's Encrypt and Cloudflare issue millions of automated SSL certificates daily to encrypt web traffic. The padlock only proves that your connection is encrypted — NOT that the server belongs to {activeComparison.brand}.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
