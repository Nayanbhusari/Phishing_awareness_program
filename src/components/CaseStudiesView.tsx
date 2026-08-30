import React, { useState } from "react";
import { CASE_STUDIES } from "../data/caseStudies";
import { CaseStudy } from "../types";
import {
  FolderLock,
  Building2,
  Calendar,
  DollarSign,
  AlertOctagon,
  CheckCircle2,
  Lightbulb,
  ShieldAlert,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const CaseStudiesView: React.FC = () => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASE_STUDIES[0].id);
  const activeCase = CASE_STUDIES.find((c) => c.id === selectedCaseId) || CASE_STUDIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-100">
      {/* Header Banner */}
      <div className="mb-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <FolderLock className="w-3.5 h-3.5" />
          <span>Real-World Forensic Investigations</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          High-Profile Phishing & Social Engineering Breaches
        </h1>
        <p className="text-slate-300 text-sm mt-1 max-w-3xl leading-relaxed">
          Examine multi-million dollar corporate disasters caused by spear phishing, third-party vendor compromises, deepfake vishing, and invoice fraud.
        </p>
      </div>

      {/* Case Studies Navigation Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {CASE_STUDIES.map((cs) => {
          const isSelected = cs.id === selectedCaseId;
          return (
            <button
              key={cs.id}
              onClick={() => setSelectedCaseId(cs.id)}
              className={`p-4 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? "bg-slate-800 border-blue-500 shadow-lg shadow-blue-500/10 text-white"
                  : "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300"
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1">
                  <span>{cs.year}</span>
                  <span className="text-rose-400 font-bold">{cs.financialImpact.split(" ")[0]}</span>
                </div>
                <h3 className="font-bold text-sm text-white mb-1 line-clamp-1">{cs.organization}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{cs.title}</p>
              </div>
              <span className="text-[10px] mt-3 font-mono px-2 py-0.5 rounded bg-slate-950 text-blue-300 border border-slate-800 w-fit">
                {cs.attackType.split(" (")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Case Study Deep-Dive Showcase */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        {/* Title Header */}
        <div className="border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3 text-xs text-slate-400 font-mono mb-2">
            <span className="flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              <span>{activeCase.organization}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Incident Year: {activeCase.year}</span>
            </span>
            <span>•</span>
            <span className="text-rose-400 font-bold font-mono">Loss: {activeCase.financialImpact}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">{activeCase.title}</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{activeCase.summary}</p>
        </div>

        {/* Attack Timeline & How It Happened */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
            <AlertOctagon className="w-4 h-4 text-blue-400" />
            <span>Attack Timeline & Progression</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeCase.howItHappened.map((step, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vulnerabilities & Outcome Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl bg-slate-950 border border-rose-500/30 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Root Vulnerabilities & Control Failures
            </h4>
            <div className="space-y-2">
              {activeCase.vulnerabilitiesExploited.map((v, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                  <span className="leading-relaxed">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Aftermath & Regulatory Outcome
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{activeCase.outcomeAndDamages}</p>
          </div>
        </div>

        {/* Lessons Learned & Actionable Takeaways */}
        <div className="p-5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Lightbulb className="w-4 h-4" />
            <span>Key Enterprise Security Takeaways</span>
          </div>
          <div className="space-y-2">
            {activeCase.keyTakeaways.map((takeaway, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{takeaway}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
