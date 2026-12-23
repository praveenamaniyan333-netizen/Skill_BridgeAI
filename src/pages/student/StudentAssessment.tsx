import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import { ASSESSMENT_QUESTIONS } from '../../data/seedData';
import { useApp } from '../../store/AppContext';

export const StudentAssessment: React.FC = () => {
  const {
    activeTrack,
    studentSkills,
    assessmentAttempts,
    updateSkillScoresAndRunAnalysis,
  } = useApp();

  const relevantQuestions = useMemo(() => {
    const skillNames = new Set(activeTrack.requiredSkills.map((s) => s.name));
    const matched = ASSESSMENT_QUESTIONS.filter((q) => skillNames.has(q.skill));
    return matched.length > 0 ? matched : ASSESSMENT_QUESTIONS.slice(0, 6);
  }, [activeTrack.requiredSkills]);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [skillAdjustments, setSkillAdjustments] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    activeTrack.requiredSkills.forEach((s) => {
      init[s.name] = studentSkills[s.name] ?? 55;
    });
    return init;
  });
  const [showSummary, setShowSummary] = useState(false);

  const answeredCount = relevantQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = relevantQuestions.filter((q) => answers[q.id] === q.correctIndex).length;

  const computeMergedScores = (): Record<string, number> => {
    const updated: Record<string, number> = { ...skillAdjustments };
    relevantQuestions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        const base = updated[q.skill] ?? 60;
        if (answers[q.id] === q.correctIndex) {
          const req = activeTrack.requiredSkills.find((r) => r.name === q.skill)?.required ?? 75;
          updated[q.skill] = Math.max(base, Math.min(96, req + 10));
        } else {
          updated[q.skill] = Math.min(base, 58);
        }
      }
    });
    return updated;
  };

  const handleRunSkillGapAnalysis = () => {
    const merged = computeMergedScores();
    const overallAttemptScore = Math.round(
      activeTrack.requiredSkills.reduce((acc, req) => acc + (merged[req.name] ?? 50), 0) /
        activeTrack.requiredSkills.length
    );
    updateSkillScoresAndRunAnalysis(merged, overallAttemptScore);
  };

  const handleQuickPassVerify = () => {
    const matchedAnswers: Record<string, number> = {};
    const matchedScores: Record<string, number> = {};
    relevantQuestions.forEach((q) => {
      matchedAnswers[q.id] = q.correctIndex;
    });
    activeTrack.requiredSkills.forEach((req) => {
      matchedScores[req.name] = Math.min(95, req.required + 12);
    });
    setAnswers(matchedAnswers);
    setSkillAdjustments(matchedScores);
    setShowSummary(true);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <section className="panel-surface flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-bold text-white">{activeTrack.title}</h2>
            <span className="badge-neutral font-mono">Attempt #{assessmentAttempts}</span>
          </div>
          <p className="mt-1 text-sm text-steel-300">
            Answer the technical questions and calibrate your confidence, then run the gap analysis.
          </p>
        </div>

        <button
          type="button"
          onClick={handleQuickPassVerify}
          className="btn-secondary shrink-0 text-xs"
          title="Auto-fill passing benchmark answers"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          Auto-Fill Passing
        </button>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Technical Questions */}
        <section className="space-y-3.5 lg:col-span-7">
          <div className="flex items-center justify-between text-xs text-steel-300">
            <span className="font-medium text-white">
              Knowledge Check ({answeredCount}/{relevantQuestions.length})
            </span>
            {showSummary ? (
              <span className="badge-matched">
                {correctCount}/{relevantQuestions.length} correct
              </span>
            ) : null}
          </div>

          {relevantQuestions.map((q, idx) => {
            const picked = answers[q.id];
            return (
              <article key={q.id} className="panel-surface p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-sky-400">
                    Q{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="badge-neutral">{q.skill}</span>
                </div>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-white">{q.prompt}</p>

                <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          setShowSummary(true);
                        }}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-sky-400 bg-sky-500/15 text-white'
                            : 'border-slate-200/[0.08] bg-navy-900/75 text-steel-200 hover:border-sky-400/35 hover:text-white'
                        }`}
                      >
                        <span className="mr-1.5 font-mono text-steel-400">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </section>

        {/* Practical Self-Check */}
        <aside className="lg:col-span-5">
          <div className="panel-surface sticky top-20 p-5 sm:p-6">
            <h3 className="font-display text-base font-semibold text-white">Skill Self-Check</h3>
            <p className="mt-0.5 text-xs text-steel-400">
              Adjust your hands-on proficiency before running analysis.
            </p>

            <div className="mt-5 space-y-4">
              {activeTrack.requiredSkills.map((req) => {
                const val = skillAdjustments[req.name] ?? studentSkills[req.name] ?? 50;
                const meets = val >= req.required;
                return (
                  <div key={req.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-100">{req.name}</span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          meets ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {val}% <span className="font-normal text-steel-400">/ {req.required}%</span>
                      </span>
                    </div>
                    <input
                      type="range"
                      min={25}
                      max={98}
                      value={val}
                      onChange={(e) =>
                        setSkillAdjustments((prev) => ({
                          ...prev,
                          [req.name]: Number(e.target.value),
                        }))
                      }
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-navy-800 accent-sky-400"
                    />
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleRunSkillGapAnalysis}
              className="btn-primary mt-6 w-full py-2.5 text-sm"
            >
              <Cpu className="h-4 w-4" />
              Run Skill Gap Analysis
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
