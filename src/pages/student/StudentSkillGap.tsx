import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cpu,
  FolderGit2,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { SkillPassportCard } from '../../components/SkillPassportCard';
import { useApp } from '../../store/AppContext';
import { GapAnalysisSnapshot } from '../../types';

const ANALYSIS_STAGES = [
  'Reading assessment scores...',
  'Comparing with employer benchmarks...',
  'Calculating skill deltas...',
  'Checking Skill Passport eligibility...',
];

export const StudentSkillGap: React.FC = () => {
  const {
    activeTrack,
    studentSkills,
    latestGapAnalysis,
    skillPassport,
    pendingAutoAnalyze,
    consumeAutoAnalyze,
    commitGapAnalysis,
    generatePassportForCurrentStudent,
    setStudentTab,
  } = useApp();

  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const buildSnapshot = useCallback((): GapAnalysisSnapshot => {
    const items = activeTrack.requiredSkills.map((req) => {
      const current = studentSkills[req.name] ?? 50;
      const gap = Math.max(0, req.required - current);
      const status: 'Matched' | 'Close' | 'Gap' =
        gap === 0 ? 'Matched' : gap <= 12 ? 'Close' : 'Gap';
      return {
        name: req.name,
        category: req.category,
        current,
        required: req.required,
        gap,
        status,
      };
    });
    const matchedCount = items.filter((i) => i.gap === 0).length;
    const overallScore = Math.round(
      items.reduce((acc, item) => acc + Math.min(100, Math.round((item.current / item.required) * 100)), 0) /
        items.length
    );
    const allMatched = matchedCount === items.length;
    return {
      analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      targetRoleId: activeTrack.id,
      targetRoleTitle: activeTrack.title,
      overallScore,
      matchedCount,
      totalCount: items.length,
      allMatched,
      items,
    };
  }, [activeTrack, studentSkills]);

  const startThreeSecondAnalysis = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setAnalyzing(true);
    setProgress(0);
    setStageIndex(0);

    const startTime = Date.now();
    const duration = 3000;

    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setStageIndex(Math.min(ANALYSIS_STAGES.length - 1, Math.floor((elapsed / duration) * ANALYSIS_STAGES.length)));

      if (elapsed >= duration) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        const snapshot = buildSnapshot();
        const passport = snapshot.allMatched ? generatePassportForCurrentStudent(snapshot) : null;
        commitGapAnalysis(snapshot, passport);
        setAnalyzing(false);
      }
    }, 60);
  }, [buildSnapshot, commitGapAnalysis, generatePassportForCurrentStudent]);

  useEffect(() => {
    if (pendingAutoAnalyze) {
      consumeAutoAnalyze();
      startThreeSecondAnalysis();
    }
  }, [consumeAutoAnalyze, pendingAutoAnalyze, startThreeSecondAnalysis]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const radarData = (latestGapAnalysis?.items ?? []).map((item) => ({
    subject: item.name.split(' ')[0],
    current: item.current,
    required: item.required,
  }));

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Control Header */}
      <section className="panel-surface flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="font-display text-lg font-bold text-white">{activeTrack.title}</h2>
          <p className="mt-0.5 text-sm text-steel-300">
            3-second AI diagnostic benchmarking your scores against live role requirements.
          </p>
        </div>
        <button
          type="button"
          disabled={analyzing}
          onClick={startThreeSecondAnalysis}
          className="btn-primary shrink-0 text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${analyzing ? 'animate-spin' : ''}`} />
          {analyzing ? 'Analyzing...' : 'Run Analysis'}
        </button>
      </section>

      {/* 3-Second Visual AI Scanner */}
      {analyzing ? (
        <section className="panel-surface relative overflow-hidden border-sky-400/30 p-8 sm:p-12">
          <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-sky-400/10 to-transparent" />
          <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center text-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <div className="animate-pulse-ring absolute inset-0 rounded-full border border-sky-400/45" />
              <div className="animate-radar-spin absolute inset-1 rounded-full border-2 border-transparent border-t-sky-400" />
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/35 bg-navy-900">
                <Cpu className="h-6 w-6 text-sky-400" />
              </div>
            </div>

            <p className="mt-5 font-mono text-xs text-sky-400">
              {((progress / 100) * 3).toFixed(1)}s / 3.0s
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-white">
              Analyzing Skill Alignment
            </h3>
            <p className="mt-1.5 text-sm text-steel-300">{ANALYSIS_STAGES[stageIndex]}</p>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-navy-900">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </section>
      ) : latestGapAnalysis ? (
        <>
          {/* Result Summary Banner */}
          <section
            className={`panel-surface border p-5 sm:p-6 ${
              latestGapAnalysis.allMatched
                ? 'border-emerald-400/30 bg-emerald-500/[0.06]'
                : 'border-amber-400/25 bg-amber-500/[0.05]'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex items-start gap-3.5">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    latestGapAnalysis.allMatched
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-amber-500/15 text-amber-300'
                  }`}
                >
                  {latestGapAnalysis.allMatched ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {latestGapAnalysis.allMatched
                      ? 'All Benchmarks Matched — Skill Passport Issued'
                      : `${latestGapAnalysis.totalCount - latestGapAnalysis.matchedCount} Skill Gap${
                          latestGapAnalysis.totalCount - latestGapAnalysis.matchedCount === 1 ? '' : 's'
                        } Found · ${latestGapAnalysis.overallScore}% Match`}
                  </h3>
                  <p className="mt-0.5 text-xs text-steel-300">
                    {latestGapAnalysis.allMatched
                      ? `Updated at ${latestGapAnalysis.analyzedAt}. You can now take industry projects and apply with your passport.`
                      : `Updated at ${latestGapAnalysis.analyzedAt}. ${latestGapAnalysis.matchedCount} of ${latestGapAnalysis.totalCount} skills already pass target thresholds.`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {latestGapAnalysis.allMatched ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setStudentTab('projects')}
                      className="btn-secondary text-xs"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-400" />
                      Industry Projects
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudentTab('jobs')}
                      className="btn-primary text-xs"
                    >
                      <Briefcase className="h-3.5 w-3.5" />
                      Apply for Jobs
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStudentTab('roadmap')}
                    className="btn-primary text-xs"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Open Learning Roadmap
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Skill Passport when all matched */}
          {latestGapAnalysis.allMatched && skillPassport ? (
            <SkillPassportCard passport={skillPassport} />
          ) : null}

          {/* Radar & Delta Table */}
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="panel-surface p-6 lg:col-span-5">
              <h3 className="font-display text-base font-semibold text-white">Competency Radar</h3>
              <div className="mt-3 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(148,179,214,0.15)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#b8d1eb', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0a162d',
                        borderColor: 'rgba(125,211,252,0.25)',
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Radar name="Target" dataKey="required" stroke="#64748b" fill="#64748b" fillOpacity={0.18} />
                    <Radar name="Current" dataKey="current" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.28} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="panel-surface overflow-hidden p-6 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-white">Skill Breakdown</h3>
                <span className="font-mono text-xs text-steel-400">
                  {latestGapAnalysis.matchedCount}/{latestGapAnalysis.totalCount} matched
                </span>
              </div>

              <div className="mt-4 divide-y divide-slate-200/[0.07]">
                {latestGapAnalysis.items.map((item) => (
                  <div key={item.name} className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-white">{item.name}</span>
                        <span className="font-mono text-xs tabular-nums sm:hidden">
                          <span className="text-sky-300">{item.current}%</span>
                          <span className="text-steel-500"> / {item.required}%</span>
                        </span>
                      </div>
                      {/* Micro comparison bar */}
                      <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-900">
                        <div
                          className={`h-full rounded-full ${
                            item.status === 'Matched'
                              ? 'bg-emerald-400'
                              : item.status === 'Close'
                              ? 'bg-amber-400'
                              : 'bg-rose-400'
                          }`}
                          style={{ width: `${Math.min(100, item.current)}%` }}
                        />
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-white/70"
                          style={{ left: `${Math.min(100, item.required)}%` }}
                          title={`Target: ${item.required}%`}
                        />
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 sm:pl-6">
                      <div className="hidden text-right font-mono text-xs tabular-nums sm:block">
                        <span className="text-sky-300">{item.current}%</span>
                        <span className="text-steel-500"> / {item.required}%</span>
                      </div>
                      <span className="w-10 text-right font-mono text-xs tabular-nums">
                        {item.gap === 0 ? (
                          <span className="text-emerald-300">—</span>
                        ) : (
                          <span className="text-rose-300">-{item.gap}%</span>
                        )}
                      </span>
                      <div className="w-20 text-right">
                        {item.status === 'Matched' ? (
                          <span className="badge-matched">
                            <CheckCircle2 className="h-3 w-3" />
                            Pass
                          </span>
                        ) : item.status === 'Close' ? (
                          <span className="badge-partial">Close</span>
                        ) : (
                          <span className="badge-gap">Gap</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      ) : (
        <section className="panel-surface flex flex-col items-center justify-center p-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
            <Cpu className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-base font-bold text-white">No analysis yet</h3>
          <p className="mt-1.5 max-w-sm text-sm text-steel-300">
            Run the 3-second analysis to benchmark your current scores against {activeTrack.title}.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setStudentTab('assessment')}
              className="btn-secondary text-xs"
            >
              Take Assessment
            </button>
            <button
              type="button"
              onClick={startThreeSecondAnalysis}
              className="btn-primary text-xs"
            >
              Run Analysis
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
