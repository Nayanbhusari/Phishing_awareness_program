import React from "react";
import { NavigationTab } from "../types";
import {
  ShieldAlert,
  BookOpen,
  Presentation,
  Inbox,
  Globe,
  Brain,
  FolderLock,
  Award,
  CheckSquare,
  ShieldCheck,
} from "lucide-react";

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab?: (tab: NavigationTab) => void;
  onSelectTab?: (tab: NavigationTab) => void;
  completedModulesCount: number;
  totalModulesCount: number;
  examPassed: boolean;
  score?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onSelectTab,
  completedModulesCount,
  totalModulesCount,
  examPassed,
}) => {
  const handleTabChange = (tab: NavigationTab) => {
    if (setActiveTab) {
      setActiveTab(tab);
    }
    if (onSelectTab) {
      onSelectTab(tab);
    }
  };

  const tabs: { id: NavigationTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "curriculum", label: "Curriculum", icon: BookOpen },
    { id: "presentation", label: "Presentation", icon: Presentation },
    { id: "simulator", label: "Spot-the-Phish Lab", icon: Inbox },
    { id: "website-inspector", label: "Website Inspector", icon: Globe },
    { id: "social-engineering", label: "Social Engineering", icon: Brain },
    { id: "case-studies", label: "Case Studies", icon: FolderLock },
    { id: "checklist", label: "Defense Checklist", icon: CheckSquare },
    { id: "exam", label: "Certification Exam", icon: Award },
  ];

  const progressPercent = Math.round((completedModulesCount / totalModulesCount) * 100);

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleTabChange("curriculum")}>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">CyberShield</span>
                <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono border border-blue-500/30">
                  TRAINING SUITE
                </span>
              </div>
              <p className="text-xs text-slate-400">Enterprise Phishing & Social Engineering Awareness Program</p>
            </div>
          </div>

          {/* Progress & Badge */}
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <div className="flex items-center justify-end gap-2 text-xs font-medium text-slate-300">
                <span>Training Progress</span>
                <span className="text-blue-400 font-bold">{progressPercent}%</span>
              </div>
              <div className="w-36 h-2 bg-slate-800 rounded-full mt-1 overflow-hidden border border-slate-700">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {examPassed ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Certified Defender</span>
              </div>
            ) : (
              <button
                onClick={() => handleTabChange("exam")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium transition-colors"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span>Take Exam</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-slate-950/80 border-t border-slate-800/80 backdrop-blur-sm overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 py-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{tab.label}</span>
                {tab.id === "exam" && examPassed && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
