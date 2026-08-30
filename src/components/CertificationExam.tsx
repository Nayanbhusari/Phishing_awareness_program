import React, { useState, useRef } from "react";
import { CERTIFICATION_EXAM_QUESTIONS } from "../data/quizQuestions";
import { QuizQuestion, CertificateData } from "../types";
import confetti from "canvas-confetti";
import {
  Award,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  RotateCcw,
  Printer,
  Download,
  AlertTriangle,
  Sparkles,
  User,
  Calendar,
  Lock,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

interface CertificationExamProps {
  onExamComplete: (score: number, passed: boolean) => void;
  passedPreviously: boolean;
}

export const CertificationExam: React.FC<CertificationExamProps> = ({
  onExamComplete,
  passedPreviously,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [recipientName, setRecipientName] = useState("Sarah Jenkins");
  const [customCertId] = useState(
    () => "CS-" + Math.floor(100000 + Math.random() * 900000)
  );

  const certificateRef = useRef<HTMLDivElement>(null);

  const questions = CERTIFICATION_EXAM_QUESTIONS;
  const currentQ = questions[currentQuestionIndex];

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  // Calculate score
  let correctCount = 0;
  questions.forEach((q) => {
    const selected = selectedAnswers[q.id];
    const correctOpt = q.options.find((o) => o.isCorrect);
    if (selected && correctOpt && selected === correctOpt.id) {
      correctCount++;
    }
  });

  const scorePercentage = Math.round((correctCount / questions.length) * 100);
  const passed = scorePercentage >= 70;

  const handleSubmitExam = () => {
    setIsSubmitted(true);
    onExamComplete(scorePercentage, passed);

    if (passed) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  };

  const handleRetakeExam = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentQuestionIndex(0);
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-100">
      {/* Header Banner */}
      <div className="mb-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Cybersecurity Awareness Final Assessment</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Official Certification Exam
          </h1>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            Complete the 10-question comprehensive exam to test your mastery. Score 70% or higher to earn your accredited Cybersecurity Awareness Certificate.
          </p>
        </div>

        {isSubmitted && (
          <div className="text-right">
            <div className="text-xs text-slate-400 font-medium">Final Exam Score</div>
            <div
              className={`text-2xl font-bold font-mono ${
                passed ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {scorePercentage}% ({correctCount}/{questions.length})
            </div>
          </div>
        )}
      </div>

      {!isSubmitted ? (
        /* Active Exam Card */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
          {/* Progress Toolbar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 text-xs text-slate-400 font-mono">
            <span className="font-semibold text-blue-400">
              QUESTION {currentQuestionIndex + 1} OF {questions.length}
            </span>
            <span>
              Answered: {answeredCount} / {questions.length}
            </span>
          </div>

          {/* Question Scenario & Text */}
          <div className="space-y-3">
            {currentQ.scenarioContext && (
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                <strong className="text-blue-400 block mb-1">Scenario Context:</strong>
                {currentQ.scenarioContext}
              </div>
            )}
            <h2 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {currentQ.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt) => {
              const isSelected = selectedAnswers[currentQ.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(currentQ.id, opt.id)}
                  className={`w-full text-left p-4 rounded-xl text-xs sm:text-sm border transition-all duration-150 flex items-start gap-3 ${
                    isSelected
                      ? "bg-blue-600/20 border-blue-500 text-white font-medium shadow-md shadow-blue-500/10"
                      : "bg-slate-950 hover:bg-slate-850 border-slate-800 text-slate-300"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 mt-0.5 ${
                      isSelected
                        ? "bg-blue-500 text-white"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {opt.id.toUpperCase()}
                  </span>
                  <span className="leading-relaxed">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {/* Step Navigation Bar */}
          <div className="border-t border-slate-800 pt-5 flex items-center justify-between gap-4">
            <button
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={() =>
                  setCurrentQuestionIndex((prev) =>
                    Math.min(questions.length - 1, prev + 1)
                  )
                }
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                disabled={answeredCount < questions.length}
                onClick={handleSubmitExam}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-emerald-900/30"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Final Exam</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results & Certificate Section */
        <div className="space-y-8">
          {/* Result Alert Header */}
          <div
            className={`p-6 rounded-2xl border ${
              passed
                ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200"
                : "bg-rose-950/40 border-rose-500/40 text-rose-200"
            } flex items-start gap-4 shadow-xl`}
          >
            {passed ? (
              <ShieldCheck className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-rose-400 flex-shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white">
                {passed
                  ? "Congratulations! You are Certified in Cybersecurity Awareness."
                  : "Certification Incomplete — 70% Required to Pass."}
              </h2>
              <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
                {passed
                  ? `You achieved an accuracy score of ${scorePercentage}%, demonstrating strong operational defense against phishing, pretexting, and social engineering attacks.`
                  : `You scored ${scorePercentage}%. Review the detailed question explanations below and retake the exam whenever you are ready.`}
              </p>
            </div>
          </div>

          {/* Certificate Generation View (if passed) */}
          {passed && (
            <div className="space-y-4">
              {/* Recipient Name Customization Input */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <User className="w-4 h-4 text-blue-400" />
                  <span>Certificate Name:</span>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded px-2.5 py-1 text-white font-semibold text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrintCertificate}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Certificate</span>
                  </button>
                </div>
              </div>

              {/* Official Credential Certificate Container */}
              <div
                ref={certificateRef}
                className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-4 border-amber-500/50 rounded-3xl p-8 sm:p-12 text-center text-slate-100 shadow-2xl relative overflow-hidden print:border-black print:text-black print:bg-white"
              >
                {/* Decorative background guilloche effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.05)_0%,transparent_70%)] pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  {/* Seal / Badge Header */}
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-600 to-yellow-400 flex items-center justify-center text-slate-950 shadow-xl shadow-amber-500/20">
                    <Award className="w-8 h-8" />
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-widest font-mono text-amber-400 font-bold">
                      Enterprise Cyber Defense Directorate
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-serif font-black tracking-tight text-white mt-1">
                      Certificate of Cybersecurity Competency
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Verification Credential ID: {customCertId}
                    </p>
                  </div>

                  <div className="py-2">
                    <span className="text-xs text-slate-400 font-serif italic">This certifies that</span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-300 mt-1">
                      {recipientName || "Security Champion"}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                    has successfully demonstrated verified operational proficiency in identifying spear phishing, email header spoofing, fraudulent credential harvesting portals, and defending against social engineering vectors with an exam score of <strong>{scorePercentage}%</strong>.
                  </p>

                  <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between max-w-lg mx-auto text-xs text-slate-400 font-mono">
                    <div className="text-left">
                      <div className="text-slate-200 font-bold">Issue Date</div>
                      <div>{new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-200 font-bold">Status</div>
                      <div className="text-emerald-400 font-semibold">Verified & Active</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Question Review Breakdown */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="font-bold text-base text-white">Full Exam Forensic Review</h3>
              <button
                onClick={handleRetakeExam}
                className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Exam</span>
              </button>
            </div>

            <div className="space-y-6">
              {questions.map((q, idx) => {
                const userChoiceId = selectedAnswers[q.id];
                const correctOpt = q.options.find((o) => o.isCorrect);
                const isUserCorrect = userChoiceId === correctOpt?.id;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-xl border ${
                      isUserCorrect
                        ? "bg-slate-950 border-emerald-500/30"
                        : "bg-slate-950 border-rose-500/30"
                    } space-y-3`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        Q{idx + 1}.
                      </span>
                      {isUserCorrect ? (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" /> Incorrect
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed">
                      {q.question}
                    </p>

                    <div className="text-xs space-y-1 bg-slate-900 p-3 rounded-lg border border-slate-800">
                      <div>
                        <span className="text-slate-400">Your Answer: </span>
                        <span
                          className={
                            isUserCorrect
                              ? "text-emerald-300 font-semibold"
                              : "text-rose-300 font-semibold"
                          }
                        >
                          {q.options.find((o) => o.id === userChoiceId)?.text || "No Answer"}
                        </span>
                      </div>
                      {!isUserCorrect && (
                        <div>
                          <span className="text-slate-400">Correct Answer: </span>
                          <span className="text-emerald-300 font-semibold">{correctOpt?.text}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed pt-1">
                      <strong className="text-blue-400">Rationale: </strong>
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
