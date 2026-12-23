import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Eye,
  Lock,
  MapPin,
  Send,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Modal } from '../../components/Modal';
import { SkillPassportCard } from '../../components/SkillPassportCard';
import { useApp } from '../../store/AppContext';
import { JobPosting } from '../../types';

export const StudentJobs: React.FC = () => {
  const {
    jobs,
    studentSkills,
    studentProfile,
    skillPassport,
    applications,
    applyForJob,
    setStudentTab,
  } = useApp();

  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [passportPreviewOpen, setPassportPreviewOpen] = useState(false);
  const [coverNote, setCoverNote] = useState(
    'Verified all required engineering competencies through SkillBridge AI and attached my digital Skill Passport for review.'
  );
  const [filterType, setFilterType] = useState<'All' | 'Full-Time' | 'Internship'>('All');

  const filteredJobs = jobs.filter((j) => filterType === 'All' || j.type === filterType);

  const handleConfirmApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    const ok = applyForJob(selectedJob.id, coverNote);
    if (ok) {
      setSelectedJob(null);
    }
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Compact Toolbar: Passport Status + Type Filter */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex w-fit rounded-lg border border-slate-200/10 bg-navy-900 p-1">
          {(['All', 'Full-Time', 'Internship'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filterType === t ? 'bg-sky-500/20 text-white' : 'text-steel-300 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {skillPassport ? (
          <div className="flex flex-wrap items-center gap-2.5 rounded-lg border border-emerald-400/20 bg-emerald-500/[0.07] px-3 py-1.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {skillPassport.passportId} · {skillPassport.overallMatchScore}% match
            </span>
            <button
              type="button"
              onClick={() => setPassportPreviewOpen(true)}
              className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-100 hover:bg-emerald-500/25"
            >
              <Eye className="h-3 w-3" />
              Preview
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-lg border border-sky-400/20 bg-sky-500/[0.07] px-3 py-1.5 text-xs text-sky-100">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-sky-400" />
              Skill Passport required to apply
            </span>
            <button
              type="button"
              onClick={() => setStudentTab('skill-gap')}
              className="font-semibold text-sky-300 hover:text-sky-200"
            >
              Generate →
            </button>
          </div>
        )}
      </div>

      {/* Roles Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {filteredJobs.map((job) => {
          const existingApp = applications.find(
            (a) => a.jobId === job.id && a.studentEmail === studentProfile.email
          );
          const avgMatch = Math.round(
            job.requiredSkills.reduce((acc, req) => {
              const cur = studentSkills[req.name] ?? 50;
              return acc + Math.min(100, Math.round((cur / req.required) * 100));
            }, 0) / Math.max(1, job.requiredSkills.length)
          );

          return (
            <article key={job.id} className="panel-surface flex flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-medium text-sky-300">{job.company}</span>
                    <span className="text-steel-600">·</span>
                    <span className="text-steel-400">{job.type}</span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-emerald-300 tabular-nums">
                    {avgMatch}% match
                  </span>
                </div>

                <h3 className="mt-2 font-display text-base font-bold text-white">{job.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-steel-300">{job.description}</p>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-steel-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-sky-400" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5 text-emerald-400" />
                    {job.compensation}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-steel-400" />
                    {job.vacancies} openings
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.requiredSkills.map((sk) => {
                    const meets = (studentSkills[sk.name] ?? 50) >= sk.required;
                    return (
                      <span key={sk.name} className={meets ? 'badge-matched' : 'badge-neutral'}>
                        {meets ? <CheckCircle2 className="h-3 w-3" /> : null}
                        {sk.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200/[0.07] pt-4">
                <span className="text-xs text-steel-400">Due {job.deadline}</span>
                {existingApp ? (
                  <span className="badge-matched">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {existingApp.status}
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!skillPassport}
                    onClick={() => setSelectedJob(job)}
                    className="btn-primary py-1.5 text-xs"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Apply
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Passport Preview Modal */}
      <Modal
        open={Boolean(passportPreviewOpen && skillPassport)}
        onClose={() => setPassportPreviewOpen(false)}
        title="Your Skill Passport"
        subtitle="Automatically attached when you apply for a role"
        maxWidthClass="max-w-3xl"
      >
        {skillPassport ? <SkillPassportCard passport={skillPassport} /> : null}
      </Modal>

      {/* Application Modal */}
      <Modal
        open={Boolean(selectedJob && skillPassport)}
        onClose={() => setSelectedJob(null)}
        title={`Apply — ${selectedJob?.title ?? ''}`}
        subtitle={`Attaches Skill Passport ${skillPassport?.passportId ?? ''} for ${selectedJob?.company ?? ''}`}
        maxWidthClass="max-w-3xl"
      >
        {skillPassport && selectedJob ? (
          <form onSubmit={handleConfirmApply} className="space-y-5">
            <SkillPassportCard passport={skillPassport} compact />

            <div>
              <label className="label-text" htmlFor="app-cover">
                Note for Hiring Team
              </label>
              <textarea
                id="app-cover"
                rows={3}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                className="input-field resize-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 border-t border-slate-200/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="btn-secondary text-xs"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary text-xs">
                <Send className="h-3.5 w-3.5" />
                Submit Application
              </button>
            </div>
          </form>
        ) : null}
      </Modal>
    </div>
  );
};
