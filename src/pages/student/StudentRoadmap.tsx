import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  RefreshCw,
  Youtube,
} from 'lucide-react';
import { SKILL_RESOURCES } from '../../data/seedData';
import { useApp } from '../../store/AppContext';

export const StudentRoadmap: React.FC = () => {
  const {
    activeTrack,
    studentSkills,
    completedModules,
    toggleModuleComplete,
    applyRoadmapBoostForRetake,
  } = useApp();

  const roadmapItems = useMemo(() => {
    const gapSkills = activeTrack.requiredSkills.filter(
      (req) => (studentSkills[req.name] ?? 50) < req.required
    );
    const list = gapSkills.length > 0 ? gapSkills : activeTrack.requiredSkills;
    return list.map((req) => ({
      req,
      current: studentSkills[req.name] ?? 50,
      gap: Math.max(0, req.required - (studentSkills[req.name] ?? 50)),
      resource: SKILL_RESOURCES[req.name],
    }));
  }, [activeTrack.requiredSkills, studentSkills]);

  const hasGaps = roadmapItems.some((i) => i.gap > 0);
  const allModuleIds = roadmapItems.flatMap((i) => i.resource?.modules.map((m) => m.id) ?? []);
  const doneCount = allModuleIds.filter((id) => completedModules.includes(id)).length;
  const totalPct = allModuleIds.length > 0 ? Math.round((doneCount / allModuleIds.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Progress Header */}
      <section className="panel-surface p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-bold text-white">{activeTrack.title}</h2>
              <span className={hasGaps ? 'badge-partial' : 'badge-matched'}>
                {hasGaps ? 'Gap Closure Plan' : 'All Matched'}
              </span>
            </div>
            <p className="mt-1 text-sm text-steel-300">
              {doneCount} of {allModuleIds.length} modules completed ({totalPct}%)
            </p>
          </div>

          <button
            type="button"
            onClick={applyRoadmapBoostForRetake}
            className="btn-primary shrink-0 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Complete &amp; Retake Assessment
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-navy-900">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${totalPct}%` }}
          />
        </div>
      </section>

      {/* Skill Learning Cards */}
      <div className="space-y-4">
        {roadmapItems.map(({ req, current, gap, resource }) => {
          if (!resource) return null;
          const skillDone = resource.modules.filter((m) => completedModules.includes(m.id)).length;
          return (
            <article key={req.name} className="panel-surface p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200/[0.07] pb-4 md:flex-row md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-white">{req.name}</h3>
                    {gap > 0 ? (
                      <span className="badge-gap">
                        -{gap}% ({current}% / {req.required}%)
                      </span>
                    ) : (
                      <span className="badge-matched">
                        <CheckCircle2 className="h-3 w-3" />
                        {current}%
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-steel-300">{resource.overview}</p>
                </div>

                <div className="flex shrink-0 items-center gap-3 text-xs text-steel-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-sky-400" />
                    {resource.estimatedHours}h
                  </span>
                  <span className="font-mono text-sky-300">
                    {skillDone}/{resource.modules.length}
                  </span>
                </div>
              </div>

              {/* Modules */}
              <div className="mt-4 grid gap-2.5 md:grid-cols-3">
                {resource.modules.map((mod) => {
                  const checked = completedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModuleComplete(mod.id, req.name)}
                      className={`flex items-start gap-2.5 rounded-lg border p-3 text-left transition-colors ${
                        checked
                          ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100'
                          : 'border-slate-200/[0.08] bg-navy-900/65 text-steel-200 hover:border-sky-400/35'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          checked ? 'text-emerald-400' : 'text-steel-500'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium leading-snug">{mod.title}</p>
                        <p className="mt-1 font-mono text-[10px] text-steel-400">{mod.duration}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Resource Links */}
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={resource.gfgUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-slate-200/[0.08] bg-navy-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/35 hover:text-white"
                >
                  <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                  GeeksforGeeks
                  <ExternalLink className="h-3 w-3 text-steel-500 group-hover:text-emerald-300" />
                </a>

                <a
                  href={resource.w3Url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-slate-200/[0.08] bg-navy-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/35 hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                  W3Schools
                  <ExternalLink className="h-3 w-3 text-steel-500 group-hover:text-sky-300" />
                </a>

                <a
                  href={resource.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-slate-200/[0.08] bg-navy-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-rose-400/35 hover:text-white"
                >
                  <Youtube className="h-3.5 w-3.5 text-rose-400" />
                  YouTube
                  <ExternalLink className="h-3 w-3 text-steel-500 group-hover:text-rose-300" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
