import React, { useState } from "react";
import { SIMULATION_EMAILS } from "../data/simulationEmails";
import { SimulationEmail, RedFlagPoint } from "../types";
import {
  Inbox,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  FileWarning,
  Eye,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Link2,
  Paperclip,
  Clock,
  User,
  Mail,
  ChevronRight,
  Info,
  ExternalLink,
} from "lucide-react";

interface UserDecision {
  choice: "phishing" | "safe";
  isCorrect: boolean;
  submitted: boolean;
}

export const SpotThePhishLab: React.FC = () => {
  const [selectedEmailId, setSelectedEmailId] = useState<string>(SIMULATION_EMAILS[0].id);
  const [userDecisions, setUserDecisions] = useState<Record<string, UserDecision>>({});
  const [showHeadersModal, setShowHeadersModal] = useState<boolean>(false);
  const [revealedRedFlags, setRevealedRedFlags] = useState<Record<string, boolean>>({});
  const [hoveredLink, setHoveredLink] = useState<{ active: boolean; display: string; actual: string } | null>(null);

  const activeEmail = SIMULATION_EMAILS.find((e) => e.id === selectedEmailId) || SIMULATION_EMAILS[0];
  const activeDecision = userDecisions[activeEmail.id];

  // Calculate score stats
  const totalScenarios = SIMULATION_EMAILS.length;
  const attemptedCount = Object.keys(userDecisions).length;
  const decisionsList: UserDecision[] = Object.values(userDecisions);
  const correctCount = decisionsList.filter((d) => d.isCorrect).length;
  const scorePercent = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const handleDecision = (choice: "phishing" | "safe") => {
    const isPhishing = activeEmail.isPhishing;
    const isCorrect = (choice === "phishing" && isPhishing) || (choice === "safe" && !isPhishing);

    setUserDecisions((prev) => ({
      ...prev,
      [activeEmail.id]: {
        choice,
        isCorrect,
        submitted: true,
      },
    }));

    // Auto reveal all red flags when decision is submitted
    setRevealedRedFlags((prev) => ({
      ...prev,
      [activeEmail.id]: true,
    }));
  };

  const handleResetLab = () => {
    setUserDecisions({});
    setRevealedRedFlags({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-100">
      {/* Top Header & Scoreboard Banner */}
      <div className="mb-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Inbox className="w-3.5 h-3.5" />
            <span>Interactive Threat Simulation Sandbox</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Spot-the-Phish Inspection Lab</h1>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            Inspect real-world email scenarios. Examine headers, hover over interactive buttons to test URLs, inspect attachments, and submit your defense verdict.
          </p>
        </div>

        {/* Score Card */}
        <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800 p-4 rounded-xl">
          <div className="text-center px-2">
            <div className="text-xs text-slate-400 font-medium">Scenarios Tested</div>
            <div className="text-lg font-bold text-white font-mono">
              {attemptedCount} / {totalScenarios}
            </div>
          </div>
          <div className="w-px h-8 bg-slate-800" />
          <div className="text-center px-2">
            <div className="text-xs text-slate-400 font-medium">Accuracy Rate</div>
            <div className="text-lg font-bold text-blue-400 font-mono">{scorePercent}%</div>
          </div>
          {attemptedCount > 0 && (
            <button
              onClick={handleResetLab}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Reset all scenarios"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inbox List (6 scenarios) */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Incoming Simulated Inboxes</span>
            <span className="text-xs text-slate-500 font-mono">{SIMULATION_EMAILS.length} Available</span>
          </div>

          {SIMULATION_EMAILS.map((email, idx) => {
            const isSelected = email.id === selectedEmailId;
            const decision = userDecisions[email.id];

            return (
              <button
                key={email.id}
                onClick={() => setSelectedEmailId(email.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? "bg-slate-800 border-blue-500/80 shadow-md shadow-blue-500/10 text-white"
                    : "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-slate-200 truncate">{email.senderName}</span>
                  <span className="text-[10px] text-slate-400 font-mono flex-shrink-0">{email.date.split(" at ")[1] || "09:00 AM"}</span>
                </div>
                <div className="text-xs font-medium text-slate-300 truncate mb-1.5">{email.subject}</div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-400 font-mono border border-slate-800">
                    {email.category}
                  </span>

                  {decision ? (
                    decision.isCorrect ? (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Correct
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-semibold border border-rose-500/30 flex items-center gap-1">
                        <XCircle className="w-3 h-3" /> Missed
                      </span>
                    )
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-semibold border border-amber-500/20">
                      Pending Inspection
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Email Client Viewer */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden text-slate-200">
            {/* Email Client Window Header Bar */}
            <div className="bg-slate-950 px-6 py-3.5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono text-slate-400">Mailbox Inspector — {activeEmail.category}</span>
              </div>
              <button
                onClick={() => setShowHeadersModal(true)}
                className="text-xs px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-medium flex items-center gap-1.5 transition-colors"
              >
                <Info className="w-3.5 h-3.5 text-blue-400" />
                <span>View Full Raw Headers</span>
              </button>
            </div>

            {/* Email Metadata Details */}
            <div className="p-6 border-b border-slate-800 bg-slate-900/80 space-y-3">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white">{activeEmail.subject}</h2>
                <span className="text-xs text-slate-400 font-mono">{activeEmail.date}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium w-16">From:</span>
                    <span className="font-semibold text-white">{activeEmail.senderName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium w-16">Address:</span>
                    <span className="font-mono text-blue-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800 select-all">
                      {activeEmail.senderEmail}
                    </span>
                  </div>
                  {activeEmail.replyTo && (
                    <div className="flex items-center gap-2 text-amber-300 font-mono text-[11px]">
                      <span className="text-slate-400 font-medium w-16">Reply-To:</span>
                      <span>{activeEmail.replyTo}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium w-16">To:</span>
                    <span className="font-mono text-slate-300">{activeEmail.recipientEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium w-16">SPF/DKIM:</span>
                    <div className="flex items-center gap-1.5 font-mono text-[10px]">
                      <span
                        className={`px-1.5 py-0.5 rounded ${
                          activeEmail.headers.spf === "PASS"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : "bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold"
                        }`}
                      >
                        SPF: {activeEmail.headers.spf}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded ${
                          activeEmail.headers.dmarc === "PASS"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : "bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold"
                        }`}
                      >
                        DMARC: {activeEmail.headers.dmarc}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Attachments Section if present */}
            {activeEmail.attachments && activeEmail.attachments.length > 0 && (
              <div className="px-6 py-3 bg-slate-950/60 border-b border-slate-800 flex items-center flex-wrap gap-3">
                <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  <Paperclip className="w-3.5 h-3.5 text-slate-400" />
                  <span>Attachments ({activeEmail.attachments.length}):</span>
                </span>
                {activeEmail.attachments.map((att, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border ${
                      att.dangerous
                        ? "bg-rose-950/40 border-rose-500/50 text-rose-200"
                        : "bg-slate-900 border-slate-700 text-slate-300"
                    }`}
                  >
                    <FileWarning className={`w-4 h-4 ${att.dangerous ? "text-rose-400" : "text-slate-400"}`} />
                    <span>{att.name}</span>
                    <span className="text-[10px] text-slate-400">({att.size})</span>
                  </div>
                ))}
              </div>
            )}

            {/* Email Body Sandbox */}
            <div className="p-6 bg-slate-950/30 min-h-[220px]">
              {/* Render HTML Body safely */}
              <div
                className="prose prose-invert max-w-none text-slate-200 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: activeEmail.bodyHtml }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLElement;
                  const anchor = target.closest("a");
                  if (anchor) {
                    setHoveredLink({
                      active: true,
                      display: activeEmail.apparentLink.displayText,
                      actual: activeEmail.apparentLink.actualDestination,
                    });
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest("a")) {
                    setHoveredLink(null);
                  }
                }}
                onClick={(e) => {
                  e.preventDefault(); // Prevent accidental navigation
                }}
              />
            </div>

            {/* Interactive Link Hover Inspector HUD */}
            <div className="px-6 py-2.5 bg-slate-950 border-t border-slate-800 text-xs flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Link2 className="w-4 h-4 text-blue-400" />
                <span className="text-slate-400 font-medium">Link Destination Inspector:</span>
                {hoveredLink ? (
                  <span className="font-mono text-cyan-300 font-semibold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {hoveredLink.actual}
                  </span>
                ) : (
                  <span className="text-slate-500 italic">Hover your mouse over links in the email to preview actual destination</span>
                )}
              </div>
              {hoveredLink && hoveredLink.display !== hoveredLink.actual && (
                <span className="text-[11px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                  ⚠️ URL Mismatch Detected
                </span>
              )}
            </div>

            {/* Decision Submission Action Bar */}
            <div className="p-6 bg-slate-900 border-t border-slate-800">
              {!activeDecision?.submitted ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-300">
                    <strong className="text-white block sm:inline">What is your security verdict?</strong> Inspect all indicators above before deciding.
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => handleDecision("safe")}
                      className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold text-xs sm:text-sm border border-slate-700 flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Mark as Legitimate (Safe)</span>
                    </button>
                    <button
                      onClick={() => handleDecision("phishing")}
                      className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-rose-900/20"
                    >
                      <ShieldAlert className="w-4 h-4 text-white" />
                      <span>Report as Phishing Attack</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Post-Decision Learning Debrief */
                <div className="space-y-4">
                  <div
                    className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                      activeDecision.isCorrect
                        ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200"
                        : "bg-rose-950/40 border-rose-500/40 text-rose-200"
                    }`}
                  >
                    {activeDecision.isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h4 className="font-bold text-sm sm:text-base mb-1">
                        {activeDecision.isCorrect ? "Excellent Detection! Your verdict was correct." : "Missed Indicators. This scenario was tricky."}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed opacity-95">
                        {activeEmail.learningDebrief.explanation}
                      </p>
                    </div>
                  </div>

                  {/* Forensic Red Flags Breakdown */}
                  {activeEmail.redFlags.length > 0 && (
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Identified Forensic Red Flags ({activeEmail.redFlags.length})</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {activeEmail.redFlags.map((rf) => (
                          <div key={rf.id} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
                            <span className="font-bold text-white block mb-0.5">{rf.title}</span>
                            <span className="text-slate-300 leading-relaxed">{rf.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Pro Defense Tip */}
                  <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/30 text-blue-200 text-xs leading-relaxed flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Pro Defensive Playbook: </strong>
                      {activeEmail.learningDebrief.defenseTip}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Raw Headers Modal */}
      {showHeadersModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 text-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Info className="w-4 h-4 text-blue-400" />
                <span>Raw Email Transmission Headers</span>
              </h3>
              <button
                onClick={() => setShowHeadersModal(false)}
                className="text-slate-400 hover:text-white text-xs px-2 py-1 bg-slate-800 rounded"
              >
                Close
              </button>
            </div>
            <pre className="font-mono text-xs text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed max-h-96">
{`Delivered-To: ${activeEmail.recipientEmail}
Received: by mx.google.com with ESMTPS id q92si90141
Return-Path: <${activeEmail.headers.returnPath}>
Authentication-Results: ${activeEmail.headers.authenticationResults}
Received-SPF: ${activeEmail.headers.spf.toLowerCase()} (google.com: domain of ${activeEmail.senderEmail})
DKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed; d=${activeEmail.senderEmail.split("@")[1]};
From: "${activeEmail.senderName}" <${activeEmail.senderEmail}>
Reply-To: ${activeEmail.replyTo || activeEmail.senderEmail}
To: <${activeEmail.recipientEmail}>
Subject: ${activeEmail.subject}
Date: ${activeEmail.date}
Message-ID: <${Math.random().toString(36).substring(2)}@${activeEmail.senderEmail.split("@")[1]}>
X-Mailer: Microsoft Outlook 16.0
X-Priority: 1 (High)`}
            </pre>
            <p className="text-xs text-slate-400">
              Notice how the <code className="text-blue-400">Return-Path</code> and <code className="text-blue-400">Authentication-Results</code> can betray the true sending infrastructure even when the display name mimics a reputable brand.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
