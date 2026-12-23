import React from 'react';
import { Award, Building2, CheckCircle2, FolderGit2, Fingerprint, ShieldCheck } from 'lucide-react';
import { SkillPassport } from '../types';
import { BrandMark } from './BrandMark';

interface SkillPassportCardProps {
  passport: SkillPassport;
  compact?: boolean;
}

export const SkillPassportCard: React.FC<SkillPassportCardProps> = ({ passport, compact = false }) => {
  return (
    <div
      className={`passport-surface overflow-hidden rounded-2xl border border-sky-400/30 shadow-passport ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <div className="relative z-10">
        {/* Top credential header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-300/10 pb-4">
          <BrandMark size={compact ? 'sm' : 'md'} subtitle="Verified Digital Skill Passport" />
          <div className="flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            AI & Benchmark Verified
          </div>
        </div>

        {/* Holder details */}
        <div className={`grid gap-4 py-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-[1.35fr_0.65fr]'}`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-steel-300">Credential Holder</p>
            <h4 className={`mt-1 font-display font-bold text-white ${compact ? 'text-lg' : 'text-2xl'}`}>
              {passport.studentName}
            </h4>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-sky-200">
              <Building2 className="h-3.5 w-3.5 text-sky-400" />
              {passport.institution} · {passport.degree}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-300/15 bg-navy-900/80 px-3 py-1.5 text-xs text-slate-200">
              <Award className="h-3.5 w-3.5 text-sky-400" />
              Qualified Track: <span className="font-semibold text-white">{passport.targetRole}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-300/10 bg-navy-950/65 p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wider text-steel-300">Match Score</span>
              <span className="font-mono text-2xl font-bold text-emerald-300 tabular-nums">
                {passport.overallMatchScore}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${Math.min(100, passport.overallMatchScore)}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-steel-300">
              <span className="inline-flex items-center gap-1">
                <FolderGit2 className="h-3 w-3 text-sky-400" />
                {passport.completedProjectsCount} Industry Project{passport.completedProjectsCount === 1 ? '' : 's'}
              </span>
              <span className="font-mono text-steel-200">{passport.issuedAt}</span>
            </div>
          </div>
        </div>

        {/* Verified competencies grid */}
        <div className="border-t border-slate-300/10 pt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-steel-300">
              Verified Competencies ({passport.skills.length})
            </span>
            <span className="text-[11px] text-emerald-300/90">All benchmarks met</span>
          </div>
          <div className={`grid gap-2.5 ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
            {passport.skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-lg border border-slate-300/10 bg-navy-900/75 px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-medium text-slate-100">{skill.name}</span>
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-steel-300">Req {skill.required}%</span>
                  <span className="font-semibold text-sky-300 tabular-nums">{skill.score}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer integrity strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-300/10 pt-3 text-[11px] text-steel-300">
          <div className="flex items-center gap-2 font-mono">
            <Fingerprint className="h-3.5 w-3.5 text-sky-400" />
            <span>ID:</span>
            <span className="text-slate-100">{passport.passportId}</span>
            <span className="text-steel-500">·</span>
            <span className="text-steel-400">Hash {passport.verificationHash}</span>
          </div>
          <span className="text-steel-400">Issued by SkillBridge AI Registry</span>
        </div>
      </div>
    </div>
  );
};
