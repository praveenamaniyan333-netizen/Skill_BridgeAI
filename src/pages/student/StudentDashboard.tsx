import React, { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Cpu,
  FolderGit2,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../../store/AppContext';

export const StudentDashboard: React.FC = () => {
  const {
    studentProfile,
    activeTrack,
    studentSkills,
    latestGapAnalysis,
    skillPassport,
    submissions,
    applications,
    completedModules,
    setStudentTab,
  } = useApp();

  const mySubmissions = useMemo(
    () => submissions.filter((s) => s.studentEmail === studentProfile.email || s.studentName === studentProfile.name),
    [studentProfile.email, studentProfile.name, submissions]
  );

  const myApplications = useMemo(
    () => applications.filter((a) => a.studentEmail === studentProfile.email || a.studentName === studentProfile.name),
    [applications, studentProfile.email, studentProfile.name]
  );

  const readinessData = useMemo(
    () =>
      activeTrack.requiredSkills.map((req) => ({
        skill: req.name.split(' ')[0],
        current: studentSkills[req.name] ?? 50,
        required: req.required,
      })),
    [activeTrack.requiredSkills, studentSkills]
  );

  const avgReadiness = useMemo(() => {
    const total = activeTrack.requiredSkills.reduce((acc, req) => {
      const score = studentSkills[req.name] ?? 50;
      return acc + Math.min(100, Math.round((score / req.required) * 100));
    }, 0);
    return Math.round(total / activeTrack.requiredSkills.length);
  }, [activeTrack.requiredSkills, studentSkills]);

  const matchedCount = activeTrack.requiredSkills.filter(
    (req) => (studentSkills[req.name] ?? 50) >= req.required
  ).length;

  const feedbackCount =
    mySubmissions.filter((s) => s.feedback).length + myApplications.filter((a) => a.feedback).length;

  const pipelineSteps = [
    { label: 'Career Goal', done: true, tab: 'career-goals' as const },
    { label: 'Assessment', done: true, tab: 'assessment' as const },
    { label: 'Gap Analysis', done: Boolean(latestGapAnalysis), tab: 'skill-gap' as const },
    {
      label: 'Roadmap',
      done: Boolean(latestGapAnalysis?.allMatched) || completedModules.length >= 4,
      tab: 'roadmap' as const,
    },
    { label: 'Projects', done: mySubmissions.length > 0, tab: 'projects' as const },
    { label: 'Apply', done: Boolean(skillPassport), tab: 'jobs' as const },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Compact Welcome Header */}
      <section className="panel-surface p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-xl font-bold text-white">
                Welcome back, {studentProfile.name}
              </h2>
              <span className={skillPassport ? 'badge-matched' : 'badge-info'}>
                {skillPassport ? (
                  <>
                    <ShieldCheck className="h-3 w-3" />
                    Passport Active
                  </>
                ) : (
                  'In Progress'
                )}
              </span>
            </div>
            <p className="mt-1 text-sm text-steel-300">
              {activeTrack.title} · {studentProfile.degree} · CGPA {studentProfile.cgpa}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={() => setStudentTab('assessment')} className="btn-secondary text-xs">
              <ClipboardCheck className="h-3.5 w-3.5 text-sky-400" />
              Assessment
            </button>
            <button type="button" onClick={() => setStudentTab('skill-gap')} className="btn-primary text-xs">
              <Cpu className="h-3.5 w-3.5" />
              Run Gap Analysis
            </button>
          </div>
        </div>

        {/* Journey Stepper */}
        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-200/[0.07] pt-4 sm:grid-cols-3 lg:grid-cols-6">
          {pipelineSteps.map((step, idx) => (
            <button
              key={step.label}
              type="button"
              onClick={() => setStudentTab(step.tab)}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                step.done
                  ? 'bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/15'
                  : 'bg-navy-900/70 text-steel-300 hover:bg-navy-800 hover:text-white'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                  step.done ? 'bg-emerald-500/20 text-emerald-300' : 'bg-navy-800 text-steel-400'
                }`}
              >
                {step.done ? '✓' : idx + 1}
              </span>
              <span className="truncate">{step.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Readiness Score',
            value: `${avgReadiness}%`,
            sub: `${matchedCount}/${activeTrack.requiredSkills.length} skills matched`,
            icon: Target,
            tone: avgReadiness >= 95 ? 'text-emerald-400' : 'text-sky-400',
            onClick: () => setStudentTab('skill-gap'),
          },
          {
            label: 'Modules Completed',
            value: `${completedModules.length}`,
            sub: 'Learning roadmap progress',
            icon: BookOpen,
            tone: 'text-sky-400',
            onClick: () => setStudentTab('roadmap'),
          },
          {
            label: 'Industry Projects',
            value: `${mySubmissions.length}`,
            sub: mySubmissions.length > 0 ? 'Submitted for review' : 'Unlocked when matched',
            icon: FolderGit2,
            tone: 'text-amber-400',
            onClick: () => setStudentTab('projects'),
          },
          {
            label: 'Applications',
            value: `${myApplications.length}`,
            sub: `${feedbackCount} feedback update${feedbackCount === 1 ? '' : 's'}`,
            icon: Briefcase,
            tone: 'text-emerald-400',
            onClick: () => setStudentTab('feedback'),
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className="panel-surface p-5 text-left transition-colors hover:border-sky-400/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-steel-400">
                  {card.label}
                </span>
                <Icon className={`h-4 w-4 ${card.tone}`} />
              </div>
              <p className="mt-2.5 font-display text-3xl font-bold text-white tabular-nums">{card.value}</p>
              <p className="mt-1 text-xs text-steel-300">{card.sub}</p>
            </button>
          );
        })}
      </section>

      {/* Chart & Next Step */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="panel-surface p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-white">Skill Readiness vs. Target</h3>
              <p className="text-xs text-steel-400">{activeTrack.title}</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-steel-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" />
                Current
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-500" />
                Target
              </span>
            </div>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={readinessData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,179,214,0.08)" vertical={false} />
                <XAxis
                  dataKey="skill"
                  tick={{ fill: '#94b3d6', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(148,179,214,0.12)' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: '#94b3d6', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(56,189,248,0.05)' }}
                  contentStyle={{
                    backgroundColor: '#0a162d',
                    borderColor: 'rgba(125,211,252,0.25)',
                    borderRadius: 8,
                    color: '#f1f5f9',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="current" name="Your Score" fill="#38bdf8" radius={[4, 4, 0, 0]} maxBarSize={28} />
                <Bar dataKey="required" name="Target" fill="#334b6e" radius={[4, 4, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel-surface flex flex-col justify-between gap-5 p-6 lg:col-span-4">
          <div>
            <h3 className="font-display text-base font-semibold text-white">Next Step</h3>
            {skillPassport ? (
              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-200">Skill Passport Issued</p>
                    <p className="mt-1 text-xs leading-relaxed text-steel-300">
                      All benchmarks matched ({skillPassport.passportId}). Submit industry projects
                      or apply directly to open roles.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setStudentTab('jobs')}
                    className="btn-primary py-1.5 text-xs"
                  >
                    Browse Jobs
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudentTab('projects')}
                    className="btn-secondary py-1.5 text-xs"
                  >
                    Projects
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <p className="text-xs leading-relaxed text-steel-300">
                  You currently match {matchedCount} of {activeTrack.requiredSkills.length} required
                  skills. Complete your assessment and run the AI analyser to unlock your roadmap or
                  Skill Passport.
                </p>
                <button
                  type="button"
                  onClick={() => setStudentTab('assessment')}
                  className="btn-primary py-1.5 text-xs"
                >
                  Start Assessment
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-slate-200/[0.07] pt-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-steel-400">
              Target Employers
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {studentProfile.targetCompanies.map((comp) => (
                <span key={comp} className="badge-neutral">
                  {comp}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
