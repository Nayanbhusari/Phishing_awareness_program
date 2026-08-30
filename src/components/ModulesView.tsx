import React, { useState } from "react";
import { TRAINING_MODULES } from "../data/trainingModules";
import { ModuleSection, QuizQuestion } from "../types";
import {
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  Smartphone,
  KeyRound,
  AtSign,
  Link2,
  FileWarning,
  Lock,
  Cpu,
  Globe,
  ClockAlert,
  UserCheck,
  Gift,
  Building2,
  CreditCard,
  Mic,
  PhoneCall,
  Key,
  RotateCcw,
} from "lucide-react";

interface ModulesViewProps {
  completedModules: Record<string, boolean>;
  onMarkModuleComplete: (moduleId: string) => void;
  onResetProgress?: () => void;
  onNavigateToSimulator: () => void;
  onNavigateToExam: () => void;
}

export const ModulesView: React.FC<ModulesViewProps> = ({
  completedModules,
  onMarkModuleComplete,
  onResetProgress,
  onNavigateToSimulator,
  onNavigateToExam,
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(TRAINING_MODULES[0].id);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "sec-0": true,
    "sec-1": true,
  });
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<string, { selectedOptionId: string; isSubmitted: boolean }>>({});

  const activeModule = TRAINING_MODULES.find((m) => m.id === selectedModuleId) || TRAINING_MODULES[0];

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectQuizOption = (questionId: string, optionId: string) => {
    setUserQuizAnswers((prev) => ({
      ...prev,
      [questionId]: { selectedOptionId: optionId, isSubmitted: true },
    }));
  };

  const isModuleFinished = completedModules[activeModule.id];

  // Helper to render icon by name
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldAlert": return <ShieldAlert className="w-5 h-5 text-blue-400" />;
      case "Smartphone": return <Smartphone className="w-5 h-5 text-purple-400" />;
      case "KeyRound": return <KeyRound className="w-5 h-5 text-emerald-400" />;
      case "AtSign": return <AtSign className="w-5 h-5 text-amber-400" />;
      case "Link2": return <Link2 className="w-5 h-5 text-cyan-400" />;
      case "FileWarning": return <FileWarning className="w-5 h-5 text-rose-400" />;
      case "Lock": return <Lock className="w-5 h-5 text-indigo-400" />;
      case "Cpu": return <Cpu className="w-5 h-5 text-teal-400" />;
      case "Globe": return <Globe className="w-5 h-5 text-blue-400" />;
      case "ClockAlert": return <ClockAlert className="w-5 h-5 text-rose-400" />;
      case "UserCheck": return <UserCheck className="w-5 h-5 text-emerald-400" />;
      case "Gift": return <Gift className="w-5 h-5 text-amber-400" />;
      case "Building2": return <Building2 className="w-5 h-5 text-blue-400" />;
      case "CreditCard": return <CreditCard className="w-5 h-5 text-rose-400" />;
      case "Mic": return <Mic className="w-5 h-5 text-purple-400" />;
      case "ShieldCheck": return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case "PhoneCall": return <PhoneCall className="w-5 h-5 text-cyan-400" />;
      case "Key": return <Key className="w-5 h-5 text-amber-400" />;
      default: return <ShieldCheck className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="mb-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive Security Curriculum</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Phishing Awareness & Cyber Defense Mastery
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Step through all 6 core educational modules to understand threat vectors, master the 5-zone email inspection technique, debunk fake login pages, and implement concrete defensive hygiene.
          </p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none" />
      </div>

      {/* Main Layout: Module Sidebar + Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Navigation Sidebar: 6 Modules */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Training Modules ({Object.keys(completedModules).length}/{TRAINING_MODULES.length} Completed)
            </h2>
            {onResetProgress && Object.keys(completedModules).length > 0 && (
              <button
                onClick={onResetProgress}
                className="text-[11px] text-slate-400 hover:text-rose-300 flex items-center gap-1 transition-colors"
                title="Reset all module progress back to 0%"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset (0%)</span>
              </button>
            )}
          </div>

          {TRAINING_MODULES.map((mod, index) => {
            const isSelected = mod.id === selectedModuleId;
            const isDone = completedModules[mod.id];

            return (
              <button
                key={mod.id}
                onClick={() => setSelectedModuleId(mod.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? "bg-slate-800 border-blue-500/80 shadow-md shadow-blue-500/10 text-white"
                    : "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300 hover:text-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isDone
                          ? "bg-emerald-500 text-slate-950 font-black"
                          : isSelected
                          ? "bg-blue-500 text-white"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {isDone ? "✓" : index + 1}
                    </span>
                    <h3 className="font-semibold text-sm leading-snug line-clamp-1">{mod.title}</h3>
                  </div>
                  {isDone && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 flex-shrink-0">
                      Done
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2 pl-8 font-normal leading-relaxed">
                  {mod.subtitle}
                </p>
              </button>
            );
          })}

          {/* Quick Action Box */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-blue-950/40 to-indigo-950/40 border border-blue-500/20 mt-6">
            <h4 className="font-semibold text-sm text-blue-200 mb-1">Ready for the Field Test?</h4>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Test your skills against realistic simulated attacks in the Spot-The-Phish Sandbox.
            </p>
            <button
              onClick={onNavigateToSimulator}
              className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span>Launch Spot-The-Phish Lab</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Content Detail Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl text-slate-200">
            {/* Module Title & Subtitle */}
            <div className="border-b border-slate-800 pb-5 mb-6">
              <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
                <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  {activeModule.title}
                </span>
                {isModuleFinished ? (
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Module Completed</span>
                  </span>
                ) : (
                  <button
                    onClick={() => onMarkModuleComplete(activeModule.id)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors shadow-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark as Completed</span>
                  </button>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{activeModule.subtitle}</h2>
              <p className="text-slate-300 text-sm mt-2 leading-relaxed">{activeModule.summary}</p>
            </div>

            {/* Key Pillars / Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {activeModule.keyPoints.map((kp, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="mb-2.5 p-2 rounded-lg bg-slate-900 w-fit border border-slate-800">
                    {renderIcon(kp.icon)}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{kp.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{kp.description}</p>
                </div>
              ))}
            </div>

            {/* Detailed Content Subsections (Accordions) */}
            <div className="space-y-4 mb-8">
              {activeModule.detailedContent.map((section, idx) => {
                const isExpanded = expandedSections[`sec-${idx}`] ?? true;
                return (
                  <div key={idx} className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
                    <button
                      onClick={() => toggleSection(`sec-${idx}`)}
                      className="w-full flex items-center justify-between p-4 bg-slate-950 hover:bg-slate-900/60 transition-colors text-left"
                    >
                      <span className="font-semibold text-sm sm:text-base text-white">{section.heading}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="p-5 border-t border-slate-800/80 space-y-4 text-slate-300 text-sm leading-relaxed">
                        <p>{section.body}</p>

                        {/* Callout Box */}
                        {section.callout && (
                          <div
                            className={`p-4 rounded-xl border ${
                              section.callout.type === "danger"
                                ? "bg-rose-950/40 border-rose-500/30 text-rose-200"
                                : section.callout.type === "warning"
                                ? "bg-amber-950/40 border-amber-500/30 text-amber-200"
                                : section.callout.type === "tip"
                                ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-200"
                                : "bg-blue-950/40 border-blue-500/30 text-blue-200"
                            }`}
                          >
                            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm mb-1">
                              {section.callout.type === "danger" && <AlertTriangle className="w-4 h-4 text-rose-400" />}
                              {section.callout.type === "warning" && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                              {section.callout.type === "tip" && <Lightbulb className="w-4 h-4 text-emerald-400" />}
                              {section.callout.type === "info" && <ShieldCheck className="w-4 h-4 text-blue-400" />}
                              <span>{section.callout.title}</span>
                            </div>
                            <p className="text-xs sm:text-sm leading-relaxed opacity-90">{section.callout.text}</p>
                          </div>
                        )}

                        {/* Bulleted Points */}
                        {section.bulletPoints && (
                          <ul className="space-y-2.5 pt-1">
                            {section.bulletPoints.map((bp, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                                <span className="leading-relaxed">{bp}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Knowledge Check / Mini Quiz Section */}
            {activeModule.quiz && activeModule.quiz.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-2 font-bold text-base text-white mb-4">
                  <HelpCircle className="w-5 h-5 text-blue-400" />
                  <span>Module Knowledge Check</span>
                </div>

                <div className="space-y-6">
                  {activeModule.quiz.map((q) => {
                    const answerState = userQuizAnswers[q.id];
                    return (
                      <div key={q.id} className="p-5 rounded-xl bg-slate-950 border border-slate-800">
                        <p className="text-sm font-semibold text-white mb-3 leading-relaxed">{q.question}</p>

                        <div className="space-y-2">
                          {q.options.map((opt) => {
                            const isSelected = answerState?.selectedOptionId === opt.id;
                            const isSubmitted = answerState?.isSubmitted;

                            let optionStyles = "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300";
                            if (isSubmitted) {
                              if (opt.isCorrect) {
                                optionStyles = "bg-emerald-950/40 border-emerald-500 text-emerald-300 font-semibold";
                              } else if (isSelected) {
                                optionStyles = "bg-rose-950/40 border-rose-500 text-rose-300";
                              } else {
                                optionStyles = "bg-slate-900 border-slate-800 text-slate-500 opacity-60";
                              }
                            }

                            return (
                              <button
                                key={opt.id}
                                onClick={() => handleSelectQuizOption(q.id, opt.id)}
                                className={`w-full text-left p-3 rounded-lg text-xs sm:text-sm border transition-colors flex items-start gap-2.5 ${optionStyles}`}
                              >
                                <span className="font-mono text-xs uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 mt-0.5">
                                  {opt.id}
                                </span>
                                <span className="leading-relaxed">{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>

                        {answerState?.isSubmitted && (
                          <div className="mt-4 p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1.5">
                            <p className="leading-relaxed">
                              <strong className="text-blue-400">Explanation:</strong> {q.explanation}
                            </p>
                            {q.proTip && (
                              <p className="text-emerald-400 font-medium leading-relaxed">
                                💡 <strong>Pro Defense Tip:</strong> {q.proTip}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bottom Complete / Next Button */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              {!isModuleFinished ? (
                <button
                  onClick={() => onMarkModuleComplete(activeModule.id)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-lg shadow-emerald-900/20"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark Module as Completed</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Completed</span>
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={onNavigateToSimulator}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold transition-colors border border-slate-700"
                >
                  Practice in Lab
                </button>
                <button
                  onClick={onNavigateToExam}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors shadow-md shadow-blue-500/20"
                >
                  Take Final Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
