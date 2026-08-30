import React, { useState, useEffect } from "react";
import { NavigationTab } from "./types";
import { Navbar } from "./components/Navbar";
import { ModulesView } from "./components/ModulesView";
import { PresentationMode } from "./components/PresentationMode";
import { SpotThePhishLab } from "./components/SpotThePhishLab";
import { WebsiteInspectorLab } from "./components/WebsiteInspectorLab";
import { SocialEngineeringExplorer } from "./components/SocialEngineeringExplorer";
import { CaseStudiesView } from "./components/CaseStudiesView";
import { SecurityChecklist } from "./components/SecurityChecklist";
import { CertificationExam } from "./components/CertificationExam";
import { TRAINING_MODULES } from "./data/trainingModules";
import { ShieldCheck } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>("curriculum");
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem("phishing_awareness_completed_modules");
      if (saved) {
        const parsed = JSON.parse(saved);
        // If legacy fallback had only mod-1, reset cleanly to empty state for 0% start
        if (Object.keys(parsed).length === 1 && (parsed["mod-1"] || parsed["module-1"])) {
          return {};
        }
        return parsed;
      }
      return {};
    } catch {
      return {};
    }
  });

  const [examPassed, setExamPassed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("phishing_awareness_exam_passed") === "true";
    } catch {
      return false;
    }
  });

  const [examScore, setExamScore] = useState<number | null>(() => {
    try {
      const s = localStorage.getItem("phishing_awareness_exam_score");
      return s ? parseInt(s, 10) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("phishing_awareness_completed_modules", JSON.stringify(completedModules));
    } catch (e) {
      console.error(e);
    }
  }, [completedModules]);

  const handleMarkModuleComplete = (moduleId: string) => {
    setCompletedModules((prev) => ({
      ...prev,
      [moduleId]: true,
    }));
  };

  const handleResetProgress = () => {
    setCompletedModules({});
    setExamPassed(false);
    setExamScore(null);
    try {
      localStorage.removeItem("phishing_awareness_completed_modules");
      localStorage.removeItem("phishing_awareness_exam_passed");
      localStorage.removeItem("phishing_awareness_exam_score");
    } catch (e) {
      console.error(e);
    }
  };

  const handleExamComplete = (score: number, passed: boolean) => {
    setExamScore(score);
    setExamPassed(passed);
    try {
      localStorage.setItem("phishing_awareness_exam_score", score.toString());
      localStorage.setItem("phishing_awareness_exam_passed", passed ? "true" : "false");
    } catch (e) {
      console.error(e);
    }
  };

  const completedCount = Object.keys(completedModules).length;
  const totalModulesCount = TRAINING_MODULES.length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Main Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSelectTab={setActiveTab}
        completedModulesCount={completedCount}
        totalModulesCount={totalModulesCount}
        examPassed={examPassed}
        score={examScore ?? 0}
        onResetProgress={handleResetProgress}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeTab === "curriculum" && (
          <ModulesView
            completedModules={completedModules}
            onMarkModuleComplete={handleMarkModuleComplete}
            onResetProgress={handleResetProgress}
            onNavigateToSimulator={() => setActiveTab("simulator")}
            onNavigateToExam={() => setActiveTab("exam")}
          />
        )}

        {activeTab === "presentation" && <PresentationMode />}

        {activeTab === "simulator" && <SpotThePhishLab />}

        {activeTab === "website-inspector" && <WebsiteInspectorLab />}

        {activeTab === "social-engineering" && <SocialEngineeringExplorer />}

        {activeTab === "case-studies" && <CaseStudiesView />}

        {activeTab === "checklist" && <SecurityChecklist />}

        {activeTab === "exam" && (
          <CertificationExam
            onExamComplete={handleExamComplete}
            passedPreviously={examPassed}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400 font-medium">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            <span>Phishing Awareness & Cyber Defense Training Platform</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>NIST / CISA Phishing Defense Standards</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
